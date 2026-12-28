"use client";

import { useActionState, useId } from "react";
import { sendInquiry, type InquiryState } from "@/lib/actions/inquiry";
import { primaryBtn } from "@/lib/styles";

const initialState: InquiryState = { ok: false };

const inputCls =
  "w-full rounded border border-line bg-white px-3 text-base focus:border-charcoal focus:outline-2 focus:outline-offset-1 focus:outline-gold aria-[invalid=true]:border-red-700";
const labelCls = "text-sm font-semibold";

function FieldError({ id, errors }: { id: string; errors?: string[] }) {
  if (!errors?.length) return null;
  return (
    <p id={id} className="text-sm text-red-700">
      {errors[0]}
    </p>
  );
}

export default function InquiryForm({
  itemId = "",
  heading = "Send us a message",
  defaultMessage = "",
}: {
  itemId?: string;
  heading?: string;
  defaultMessage?: string;
}) {
  const [state, formAction, pending] = useActionState(sendInquiry, initialState);
  const id = useId();
  const v = state.values;
  const fe = state.fieldErrors ?? {};

  if (state.ok) {
    return (
      <div role="status" className="flex flex-col gap-2 border border-line bg-white p-6">
        <p className="font-serif text-2xl font-semibold">Thank you, we got your message</p>
        <p className="text-stone-600">
          We&apos;ll get back to you soon. For a faster answer, call or WhatsApp us.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <h2 className="font-serif text-3xl font-semibold">{heading}</h2>

      {state.error && (
        <p role="alert" className="border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          {state.error}
        </p>
      )}

      <input type="hidden" name="itemId" value={itemId} />

      {/* Honeypot: hidden from people, bots fill it in */}
      <div aria-hidden="true" className="hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor={`${id}-name`} className={labelCls}>Name</label>
        <input
          id={`${id}-name`}
          name="name"
          required
          maxLength={100}
          autoComplete="name"
          defaultValue={v?.name}
          aria-invalid={!!fe.name}
          aria-describedby={fe.name ? `${id}-name-error` : undefined}
          className={`${inputCls} h-12`}
        />
        <FieldError id={`${id}-name-error`} errors={fe.name} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label htmlFor={`${id}-email`} className={labelCls}>Email</label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            maxLength={200}
            autoComplete="email"
            defaultValue={v?.email}
            aria-invalid={!!fe.email}
            aria-describedby={`${id}-contact-hint${fe.email ? ` ${id}-email-error` : ""}`}
            className={`${inputCls} h-12`}
          />
          <FieldError id={`${id}-email-error`} errors={fe.email} />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor={`${id}-phone`} className={labelCls}>Phone</label>
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            maxLength={40}
            autoComplete="tel"
            defaultValue={v?.phone}
            aria-invalid={!!fe.phone}
            aria-describedby={`${id}-contact-hint${fe.phone ? ` ${id}-phone-error` : ""}`}
            className={`${inputCls} h-12`}
          />
          <FieldError id={`${id}-phone-error`} errors={fe.phone} />
        </div>
      </div>
      <p id={`${id}-contact-hint`} className="-mt-3 text-sm text-stone-600">
        Email or phone, so we can reply.
      </p>

      <div className="flex flex-col gap-1">
        <label htmlFor={`${id}-message`} className={labelCls}>Message</label>
        <textarea
          id={`${id}-message`}
          name="message"
          required
          rows={5}
          maxLength={2000}
          defaultValue={v?.message ?? defaultMessage}
          aria-invalid={!!fe.message}
          aria-describedby={fe.message ? `${id}-message-error` : undefined}
          className={`${inputCls} py-3`}
        />
        <FieldError id={`${id}-message-error`} errors={fe.message} />
      </div>

      <button
        type="submit"
        disabled={pending}
        className={`${primaryBtn} sm:self-start disabled:opacity-60`}
      >
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}