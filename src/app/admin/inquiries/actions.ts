"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const input = z.object({
  id: z.uuid(),
  status: z.enum(["new", "replied", "closed"]),
});

export async function setInquiryStatus(
  id: string,
  status: string,
): Promise<{ error?: string }> {
  const parsed = input.safeParse({ id, status });
  if (!parsed.success) return { error: "Invalid request." };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("inquiries")
    .update({ status: parsed.data.status })
    .eq("id", parsed.data.id)
    .select("id");

  if (error) {
    console.error("Inquiry status update failed:", error.message);
    return { error: "Couldn't update the message. Please try again." };
  }
  if (!data?.length) {
    return { error: "You don't have permission to update this message." };
  }

  revalidatePath("/admin", "layout");
  return {};
}