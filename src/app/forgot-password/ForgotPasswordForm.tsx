"use client";

import Link from "next/link";
import { useActionState } from "react";
import { requestPasswordReset, type ForgotState } from "./actions";

const initialState: ForgotState = { sent: false };

export default function ForgotPasswordForm() {
  const [state, formAction, pending] = useActionState(requestPasswordReset, initialState);

  if (state.sent) {
    return (
      <div role="status" className="flex flex-col gap-3 rounded border border-line bg-white p-6">
        <p className="font-serif text-2xl font-semibold">Check your email</p>
        <p className="text-stone-600">
          If an account exists for that address, we&apos;ve sent a link to reset
          your password. Open it on this same device and browser. The link only
          works for a limited time.
        </p>
        <Link href="/login" className="py-2 text-sm font-semibold text-gold-dark hover:underline">
          ← Back to sign in
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-4 rounded border border-line bg-white p-6">
      <div className="flex flex-col gap-1">
        <label htmlFor="email" className="text-sm font-semibold">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          aria-invalid={!!state.error}
          aria-describedby={state.error ? "email-error" : undefined}
          className="h-12 rounded border border-line px-3 text-base focus:border-charcoal focus:outline-2 focus:outline-offset-1 focus:outline-gold"
        />
        {state.error && (
          <p id="email-error" className="text-sm text-red-700">{state.error}</p>
        )}
      </div>
      <button
        type="submit"
        disabled={pending}
        className="h-12 rounded bg-charcoal text-sm font-semibold uppercase tracking-[0.08em] text-white disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send reset link"}
      </button>
      <Link href="/login" className="self-center py-2 text-sm font-semibold text-gold-dark hover:underline">
        Back to sign in
      </Link>
    </form>
  );
}