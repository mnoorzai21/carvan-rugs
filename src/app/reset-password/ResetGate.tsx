import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import ResetPasswordForm from "./ResetPasswordForm";

export default async function ResetGate() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <div className="flex flex-col gap-3 rounded border border-line bg-white p-6">
        <p className="font-semibold">This reset link has expired or was already used.</p>
        <p className="text-stone-600">Request a new one and open it on this same device.</p>
        <Link href="/forgot-password" className="py-2 text-sm font-semibold text-gold-dark hover:underline">
          Send a new link →
        </Link>
      </div>
    );
  }

  return <ResetPasswordForm email={user.email ?? ""} />;
}