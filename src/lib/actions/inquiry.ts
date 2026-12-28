"use server";

import { z } from "zod";
import { createPublicClient } from "@/lib/supabase/public";
import { inquirySchema, type InquiryValues } from "@/lib/validation/inquiry";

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

  return { ok: true };
}