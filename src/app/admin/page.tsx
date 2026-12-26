import { connection } from "next/server";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { logout } from "../login/actions";

export const metadata = {
  title: "Staff admin",
};

async function SignedInAs() {
  await connection();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <p className="text-stone-600">
      Signed in as <strong className="text-charcoal">{user.email}</strong>
    </p>
  );
}

export default function AdminPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-6 px-6 py-16">
      <h1 className="font-serif text-4xl font-semibold">Staff admin</h1>
      <Suspense fallback={<p className="text-stone-600">Checking sign-in…</p>}>
        <SignedInAs />
      </Suspense>
      <form action={logout}>
        <button
          type="submit"
          className="h-11 rounded border border-charcoal px-5 text-sm font-semibold uppercase tracking-[0.08em]"
        >
          Sign out
        </button>
      </form>
    </main>
  );
}