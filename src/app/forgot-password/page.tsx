import type { Metadata } from "next";
import ForgotPasswordForm from "./ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Reset your password",
  robots: { index: false, follow: false },
};

export default function ForgotPasswordPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center gap-6 px-4 py-12">
      <div className="flex flex-col gap-2">
        <h1 className="font-serif text-4xl font-semibold">Reset your password</h1>
        <p className="text-stone-600">
          Enter the email you use to sign in, and we&apos;ll send you a link.
        </p>
      </div>
      <ForgotPasswordForm />
    </main>
  );
}