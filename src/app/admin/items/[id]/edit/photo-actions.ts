"use server";

import { revalidatePath } from "next/cache";
import { destroyImage, signParams } from "@/lib/cloudinary";
import { createClient } from "@/lib/supabase/server";

const FOLDER = "carvan/items";
const CLOUD = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

async function requireStaff() {
  const supabase = await createClient();
  const { data: isStaff } = await supabase.rpc("is_staff");
  if (!isStaff) {
    throw new Error("Only staff can manage photos.");
  }
  return supabase;
}

export async function getUploadSignature() {
  await requireStaff();
  const timestamp = Math.round(Date.now() / 1000);
  return {
    cloudName: CLOUD!,
    apiKey: process.env.CLOUDINARY_API_KEY!,
    folder: FOLDER,
    timestamp,
    signature: signParams({ folder: FOLDER, timestamp }),
  };
}

export async function addImage(itemId: string, url: string, publicId: string) {
  if (!url.startsWith(`https://res.cloudinary.com/${CLOUD}/`)) {
    throw new Error("Invalid image address.");
  }

  const supabase = await requireStaff();

  const { count } = await supabase
    .from("item_images")
    .select("id", { count: "exact", head: true })
    .eq("item_id", itemId);

  const { error } = await supabase.from("item_images").insert({
    item_id: itemId,
    url,
    public_id: publicId,
    position: count ?? 0,
  });

  if (error) throw new Error(error.message);

  revalidatePath(`/admin/items/${itemId}/edit`);
  revalidatePath("/admin");
}

export async function deleteImage(imageId: string) {
  const supabase = await requireStaff();

  const { data, error } = await supabase
    .from("item_images")
    .delete()
    .eq("id", imageId)
    .select("item_id, public_id");

  if (error) throw new Error(error.message);
  const deleted = data?.[0];
  if (!deleted) throw new Error("Photo not found.");

  if (deleted.public_id) {
    await destroyImage(deleted.public_id);
  }

  revalidatePath(`/admin/items/${deleted.item_id}/edit`);
  revalidatePath("/admin");
}