import { Resend } from "resend";
import { SITE_URL } from "@/lib/site";

type NewInquiry = {
  name: string;
  email: string | null;
  phone: string | null;
  message: string;
  itemTitle: string | null;
};

export async function notifyNewInquiry(inquiry: NewInquiry) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_NOTIFY_TO;
  if (!apiKey || !to) {
    console.warn("Inquiry email skipped: RESEND_API_KEY or INQUIRY_NOTIFY_TO is not set.");
    return;
  }
  const from = process.env.INQUIRY_NOTIFY_FROM || "Carvan Website <onboarding@resend.dev>";

  // Keep the subject on one line, whatever the customer typed
  const name = inquiry.name.replace(/\s+/g, " ").trim();
  const item = inquiry.itemTitle?.replace(/\s+/g, " ").trim();

  const lines = [
    `New message from ${name}`,
    "",
    item ? `About: ${item}` : null,
    inquiry.email ? `Email: ${inquiry.email}` : null,
    inquiry.phone ? `Phone: ${inquiry.phone}` : null,
    "",
    inquiry.message,
    "",
    `Open the inbox: ${SITE_URL}/admin/inquiries`,
  ].filter((line): line is string => line !== null);

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    subject: item ? `New message from ${name} about ${item}` : `New message from ${name}`,
    text: lines.join("\n"),
    replyTo: inquiry.email ?? undefined,
  });

  if (error) {
    console.error("Inquiry email failed:", error.message);
  }
}