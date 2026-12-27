import { createClient } from "@supabase/supabase-js";

// For public pages: no cookies, so it always reads as an anonymous visitor.
// Even a signed-in staff member only sees published items here (RLS).
export function createPublicClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    { auth: { persistSession: false } },
  );
}