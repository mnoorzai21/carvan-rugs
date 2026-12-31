import type { Metadata } from "next";
import { Suspense } from "react";
import ResetGate from "./ResetGate";

export const metadata: Metadata = {
  title: "Choose a new password",
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center gap-6 px-4 py-12">
      <h1 className="font-serif text-4xl font-semibold">Choose a new password</h1>
      <Suspense fallback={<p className="text-stone-600">Loading…</p>}>
        <ResetGate />
      </Suspense>
    </main>
  );
}