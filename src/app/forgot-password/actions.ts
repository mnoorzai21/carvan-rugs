"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { SITE_URL } from "@/lib/site";
import { createClient } from "@/lib/supabase/server";

export type ForgotState = { sent: boolean; error?: string };

export async function requestPasswordReset(
  _prev: ForgotState,
  formData: FormData,
): Promise<ForgotState> {
  const parsed = z.email().safeParse(String(formData.get("email") ?? "").trim());
  if (!parsed.success) {
    return { sent: false, error: "Please enter a valid email address." };
  }

  const origin = (await headers()).get("origin") ?? SITE_URL;
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(parsed.data, {
    redirectTo: `${origin}/auth/callback?next=/reset-password`,
  });

  if (error) {
    console.error("Password reset request failed:", error.message);
  }

  // Same answer either way, so nobody can find out which emails have accounts
  return { sent: true };
}