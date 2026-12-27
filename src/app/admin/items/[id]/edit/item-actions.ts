"use server";

import { revalidatePath } from "next/cache";
import { destroyImage } from "@/lib/cloudinary";
import { createClient } from "@/lib/supabase/server";

type Result = { error?: string; id?: string; category?: string };

export async function duplicateItem(itemId: string): Promise<Result> {
  const supabase = await createClient();

  const { data: isStaff } = await supabase.rpc("is_staff");
  if (!isStaff) return { error: "Only staff can duplicate items." };

  const { data: item } = await supabase
    .from("items")
    .select("*")
    .eq("id", itemId)
    .maybeSingle();
  if (!item) return { error: "Item not found." };

  // Copy everything except the id, timestamps, SKU and sale details
  const copy: Record<string, unknown> = { ...item };
  delete copy.id;
  delete copy.created_at;
  delete copy.updated_at;

  const { data: created, error } = await supabase
    .from("items")
    .insert({
      ...copy,
      title: `${item.title} (copy)`,
      sku: null,
      status: "draft",
      sold_at: null,
      sold_price: null,
    })
    .select("id")
    .single();

  if (error) return { error: error.message };

  revalidatePath("/admin");
  return { id: created.id };
}

export async function deleteItem(itemId: string): Promise<Result> {
  const supabase = await createClient();

  const { data: isOwner } = await supabase.rpc("is_owner");
  if (!isOwner) return { error: "Only the owner can delete items." };

  // Remember the photos before the item (and its photo rows) are deleted
  const { data: images } = await supabase
    .from("item_images")
    .select("public_id")
    .eq("item_id", itemId);

  const { data, error } = await supabase
    .from("items")
    .delete()
    .eq("id", itemId)
    .select("category");

  if (error) return { error: error.message };
  if (!data || data.length === 0) return { error: "Item not found." };

  await Promise.all(
    (images ?? [])
      .filter((image) => image.public_id)
      .map((image) => destroyImage(image.public_id)),
  );

  revalidatePath("/admin");
  return { category: data[0].category };
}