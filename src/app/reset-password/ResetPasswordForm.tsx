"use client";

import { useActionState } from "react";
import { updatePassword, type ResetState } from "./actions";

const initialState: ResetState = {};

const inputCls =
  "h-12 rounded border border-line px-3 text-base focus:border-charcoal focus:outline-2 focus:outline-offset-1 focus:outline-gold aria-[invalid=true]:border-red-700";

export default function ResetPasswordForm({ email }: { email: string }) {
  const [state, formAction, pending] = useActionState(updatePassword, initialState);
  const fe = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="flex flex-col gap-4 rounded border border-line bg-white p-6">
      {/* Lets password managers save the new password for the right account */}
      <input type="email" name="username" value={email} autoComplete="username" readOnly hidden />

      {state.error && (
        <p role="alert" className="border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          {state.error}
        </p>
      )}

      <div className="flex flex-col gap-1">
        <label htmlFor="password" className="text-sm font-semibold">New password</label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={8}
          maxLength={72}
          autoComplete="new-password"
          aria-invalid={!!fe.password}
          aria-describedby={fe.password ? "password-error" : "password-hint"}
          className={inputCls}
        />
        {fe.password ? (
          <p id="password-error" className="text-sm text-red-700">{fe.password[0]}</p>
        ) : (
          <p id="password-hint" className="text-sm text-stone-600">At least 8 characters.</p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="confirm" className="text-sm font-semibold">Confirm new password</label>
        <input
          id="confirm"
          name="confirm"
          type="password"
          required
          autoComplete="new-password"
          aria-invalid={!!fe.confirm}
          aria-describedby={fe.confirm ? "confirm-error" : undefined}
          className={inputCls}
        />
        {fe.confirm && (
          <p id="confirm-error" className="text-sm text-red-700">{fe.confirm[0]}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="h-12 rounded bg-gold text-sm font-semibold uppercase tracking-[0.08em] text-charcoal disabled:opacity-60"
      >
        {pending ? "Saving…" : "Save new password"}
      </button>
    </form>
  );
}