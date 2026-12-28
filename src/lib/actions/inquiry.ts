"use server";

import { z } from "zod";
import { createPublicClient } from "@/lib/supabase/public";
import { inquirySchema, type InquiryValues } from "@/lib/validation/inquiry";
import { after } from "next/server";
import { notifyNewInquiry } from "@/lib/email";

export type InquiryState = {
  ok: boolean;
  error?: string;
  fieldErrors?: Partial<Record<keyof InquiryValues, string[]>>;
  values?: InquiryValues;
};

export async function sendInquiry(
  _prev: InquiryState,
  formData: FormData,
): Promise<InquiryState> {
  // Honeypot: real people never see this field, bots fill it in
  if (String(formData.get("website") ?? "") !== "") {
    return { ok: true };
  }

  const values: InquiryValues = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    message: String(formData.get("message") ?? ""),
    itemId: String(formData.get("itemId") ?? ""),
  };

  const parsed = inquirySchema.safeParse(values);
  if (!parsed.success) {
    return { ok: false, fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
  }

  const { name, email, phone, message, itemId } = parsed.data;
  const supabase = createPublicClient();
  const { error } = await supabase.from("inquiries").insert({
    name,
    email: email || null,
    phone: phone || null,
    message,
    item_id: itemId || null,
  });

  if (error) {
    console.error("Inquiry insert failed:", error.message);
    return {
      ok: false,
      error: "Sorry, we couldn't send your message. Please call or WhatsApp us instead.",
      values,
    };
  }

  // Send the email after the response, so the customer doesn't wait for it
  after(async () => {
    let itemTitle: string | null = null;
    if (itemId) {
      const { data } = await supabase
        .from("items")
        .select("title")
        .eq("id", itemId)
        .maybeSingle();
      itemTitle = data?.title ?? null;
    }
    await notifyNewInquiry({
      name,
      email: email || null,
      phone: phone || null,
      message,
      itemTitle,
    });
  });

  return { ok: true };
}