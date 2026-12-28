import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";

export default async function NewInquiriesBadge() {
  await connection();
  const supabase = await createClient();
  const { count } = await supabase
    .from("inquiries")
    .select("id", { count: "exact", head: true })
    .eq("status", "new");

  if (!count) return null;

  return (
    <span className="ml-1.5 rounded-full bg-gold px-2 py-0.5 text-xs font-bold text-charcoal">
      {count}
      <span className="sr-only"> new</span>
    </span>
  );
}