"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import {
  jewelrySchema,
  type JewelryFormState,
  type JewelryFormValues,
} from "@/lib/validation/jewelry";

type JewelryData = z.infer<typeof jewelrySchema>;

function readValues(formData: FormData): JewelryFormValues {
  return {
    jewelry_kind: String(formData.get("jewelry_kind") ?? ""),
    title: String(formData.get("title") ?? ""),
    sku: String(formData.get("sku") ?? ""),
    jewelry_type: String(formData.get("jewelry_type") ?? ""),
    main_stone: String(formData.get("main_stone") ?? ""),
    carat: String(formData.get("carat") ?? ""),
    weight_g: String(formData.get("weight_g") ?? ""),
    size_or_length: String(formData.get("size_or_length") ?? ""),
    certificate_available: formData.get("certificate_available") === "on",
    price: String(formData.get("price") ?? ""),
    description: String(formData.get("description") ?? ""),
  };
}

// Only keep the fields that belong to the chosen kind
function buildRow(data: JewelryData) {
  const isPiece = data.jewelry_kind === "piece";
  return {
    title: data.title,
    sku: data.sku,
    jewelry_kind: data.jewelry_kind,
    main_stone: data.main_stone,
    certificate_available: data.certificate_available,
    price: data.price,
    description: data.description,
    jewelry_type: isPiece ? data.jewelry_type : null,
    size_or_length: isPiece ? data.size_or_length : null,
    weight_g: isPiece ? data.weight_g : null,
    carat: isPiece ? null : data.carat,
  };
}

function saveError(
  error: { code?: string; message: string },
  values: JewelryFormValues,
): JewelryFormState {
  if (error.code === "23505") {
    return {
      message: "Please fix the highlighted fields.",
      errors: { sku: ["This SKU is already used by another item."] },
      values,
    };
  }
  return { message: `Could not save: ${error.message}`, values };
}

export async function createJewelry(
  _prevState: JewelryFormState,
  formData: FormData,
): Promise<JewelryFormState> {
  const values = readValues(formData);
  const parsed = jewelrySchema.safeParse(values);
  if (!parsed.success) {
    return {
      message: "Please fix the highlighted fields.",
      errors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  const status = formData.get("intent") === "publish" ? "for_sale" : "draft";

  const supabase = await createClient();
  const { error } = await supabase.from("items").insert({
    ...buildRow(parsed.data),
    category: "jewelry",
    status,
    show_price: false, // jewelry is always "Call for price"
  });

  if (error) return saveError(error, values);

  revalidatePath("/admin");
  redirect(`/admin?category=jewelry&status=${status}`);
}

export async function updateJewelry(
  itemId: string,
  _prevState: JewelryFormState,
  formData: FormData,
): Promise<JewelryFormState> {
  const values = readValues(formData);
  const parsed = jewelrySchema.safeParse(values);
  if (!parsed.success) {
    return {
      message: "Please fix the highlighted fields.",
      errors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("items")
    .update(buildRow(parsed.data))
    .eq("id", itemId)
    .eq("category", "jewelry")
    .select("status");

  if (error) return saveError(error, values);
  if (!data || data.length === 0) {
    return { message: "You don't have permission to change this item.", values };
  }

  revalidatePath("/admin");
  redirect(`/admin?category=jewelry&status=${data[0].status}`);
}