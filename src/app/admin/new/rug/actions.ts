"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import {
  rugSchema,
  type RugFormState,
  type RugFormValues,
} from "@/lib/validation/rug";

function readValues(formData: FormData): RugFormValues {
  return {
    title: String(formData.get("title") ?? ""),
    sku: String(formData.get("sku") ?? ""),
    rug_style: String(formData.get("rug_style") ?? ""),
    size_label: String(formData.get("size_label") ?? ""),
    age: String(formData.get("age") ?? ""),
    material: String(formData.get("material") ?? ""),
    dyes: String(formData.get("dyes") ?? ""),
    colors: formData.getAll("colors").map(String),
    price: String(formData.get("price") ?? ""),
    description: String(formData.get("description") ?? ""),
  };
}

function saveError(
  error: { code?: string; message: string },
  values: RugFormValues,
): RugFormState {
  if (error.code === "23505") {
    return {
      message: "Please fix the highlighted fields.",
      errors: { sku: ["This SKU is already used by another item."] },
      values,
    };
  }
  return { message: `Could not save: ${error.message}`, values };
}

export async function createRug(
  _prevState: RugFormState,
  formData: FormData,
): Promise<RugFormState> {
  const values = readValues(formData);
  const parsed = rugSchema.safeParse(values);
  if (!parsed.success) {
    return {
      message: "Please fix the highlighted fields.",
      errors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  const status = formData.get("intent") === "publish" ? "for_sale" : "draft";

  const supabase = await createClient();
  const { error } = await supabase
    .from("items")
    .insert({ ...parsed.data, category: "rug", status, show_price: true });

  if (error) return saveError(error, values);

  revalidatePath("/admin");
  redirect(`/admin?category=rug&status=${status}`);
}

export async function updateRug(
  itemId: string,
  _prevState: RugFormState,
  formData: FormData,
): Promise<RugFormState> {
  const values = readValues(formData);
  const parsed = rugSchema.safeParse(values);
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
    .update(parsed.data)
    .eq("id", itemId)
    .eq("category", "rug")
    .select("status");

  if (error) return saveError(error, values);
  if (!data || data.length === 0) {
    return { message: "You don't have permission to change this item.", values };
  }

  revalidatePath("/admin");
  redirect(`/admin?category=rug&status=${data[0].status}`);
}