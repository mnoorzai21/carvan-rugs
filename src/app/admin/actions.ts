"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

const STATUSES = ["for_sale", "on_hold", "sold", "draft", "archived"] as const;
type Status = (typeof STATUSES)[number];

export async function setStatus(itemId: string, status: Status) {
  if (!STATUSES.includes(status)) {
    throw new Error("Invalid status.");
  }

  const supabase = await createClient();

  // Leaving "sold" clears the sale details
  const changes =
    status === "sold"
      ? { status }
      : { status, sold_at: null, sold_price: null };

  const { data, error } = await supabase
    .from("items")
    .update(changes)
    .eq("id", itemId)
    .select("id");

  if (error) throw new Error(error.message);
  if (!data || data.length === 0) {
    throw new Error("You don't have permission to change this item.");
  }

  revalidatePath("/admin");
}

export async function markSold(formData: FormData) {
  const itemId = String(formData.get("itemId") ?? "");
  const priceText = String(formData.get("soldPrice") ?? "").trim();
  const showInGallery = formData.get("showInGallery") === "on";

  const soldPrice = priceText === "" ? null : Number(priceText);
  if (soldPrice !== null && (Number.isNaN(soldPrice) || soldPrice < 0)) {
    throw new Error("Please enter a valid price.");
  }

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("items")
    .update({
      status: "sold",
      sold_at: new Date().toISOString(),
      sold_price: soldPrice,
      show_in_sold_gallery: showInGallery,
    })
    .eq("id", itemId)
    .select("id");

  if (error) throw new Error(error.message);
  if (!data || data.length === 0) {
    throw new Error("You don't have permission to change this item.");
  }

  revalidatePath("/admin");
}