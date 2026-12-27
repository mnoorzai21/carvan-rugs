"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { JEWELRY_KINDS, JEWELRY_STONES, JEWELRY_TYPES } from "@/lib/options";
import type {
  JewelryFormState,
  JewelryFormValues,
} from "@/lib/validation/jewelry";

type Props = {
  action: (state: JewelryFormState, formData: FormData) => Promise<JewelryFormState>;
  initialValues?: JewelryFormValues;
  mode?: "create" | "edit";
};

const label =
  "text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark";
const input =
  "h-12 rounded border border-line bg-white px-3 text-base aria-[invalid=true]:border-red-600";
const optional = "font-normal normal-case tracking-normal text-stone-500";

function FieldError({ id, messages }: { id: string; messages?: string[] }) {
  if (!messages?.length) return null;
  return (
    <p id={id} className="text-sm text-red-700">
      {messages[0]}
    </p>
  );
}

export default function JewelryForm({ action, initialValues, mode = "create" }: Props) {
  const [state, formAction, pending] = useActionState(action, {});
  const v = state.values ?? initialValues;
  const e = state.errors ?? {};
  const [kind, setKind] = useState<string>(v?.jewelry_kind || "piece");

  return (
    <form action={formAction} className="flex flex-col gap-5 pb-28">
      {state.message && (
        <p role="alert" className="rounded bg-red-50 p-3 text-sm text-red-800">
          {state.message}
        </p>
      )}

      <fieldset className="flex flex-col gap-2">
        <legend className={`${label} mb-2`}>What is it?</legend>
        <div className="grid grid-cols-2 gap-3">
          {JEWELRY_KINDS.map((k) => (
            <label
              key={k.value}
              className="flex h-12 cursor-pointer items-center justify-center rounded border border-line bg-white text-sm has-[:checked]:border-2 has-[:checked]:border-gold has-[:checked]:bg-[#FAF6E8] has-[:checked]:font-semibold"
            >
              <input
                type="radio"
                name="jewelry_kind"
                value={k.value}
                checked={kind === k.value}
                onChange={() => setKind(k.value)}
                className="sr-only"
              />
              {k.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="title" className={label}>Name</label>
        <input
          id="title"
          name="title"
          defaultValue={v?.title ?? ""}
          placeholder={kind === "piece" ? "e.g. Silver Ruby Ring" : "e.g. Afghan Emerald, 2.1 ct"}
          aria-invalid={!!e.title}
          aria-describedby="title-error"
          className={input}
        />
        <FieldError id="title-error" messages={e.title} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {kind === "piece" && (
          <div className="flex flex-col gap-1.5">
            <label htmlFor="jewelry_type" className={label}>Type</label>
            <select
              id="jewelry_type"
              name="jewelry_type"
              defaultValue={v?.jewelry_type || JEWELRY_TYPES[0]}
              aria-invalid={!!e.jewelry_type}
              aria-describedby="jewelry_type-error"
              className={input}
            >
              {JEWELRY_TYPES.map((o) => <option key={o}>{o}</option>)}
            </select>
            <FieldError id="jewelry_type-error" messages={e.jewelry_type} />
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <label htmlFor="main_stone" className={label}>Main stone</label>
          <select
            id="main_stone"
            name="main_stone"
            defaultValue={v?.main_stone || JEWELRY_STONES[0]}
            aria-invalid={!!e.main_stone}
            className={input}
          >
            {JEWELRY_STONES.map((o) => <option key={o}>{o}</option>)}
          </select>
          <FieldError id="main_stone-error" messages={e.main_stone} />
        </div>

        {kind === "piece" ? (
          <>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="size_or_length" className={label}>Ring size / length <span className={optional}>(optional)</span></label>
              <input id="size_or_length" name="size_or_length" defaultValue={v?.size_or_length ?? ""} placeholder="e.g. 7 or 18 in" className={input} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="weight_g" className={label}>Weight (g) <span className={optional}>(optional)</span></label>
              <input id="weight_g" name="weight_g" type="number" min="0" step="0.01" inputMode="decimal" defaultValue={v?.weight_g ?? ""} placeholder="0.0" aria-invalid={!!e.weight_g} aria-describedby="weight_g-error" className={input} />
              <FieldError id="weight_g-error" messages={e.weight_g} />
            </div>
          </>
        ) : (
          <div className="flex flex-col gap-1.5">
            <label htmlFor="carat" className={label}>Carat weight <span className={optional}>(optional)</span></label>
            <input id="carat" name="carat" type="number" min="0" step="0.01" inputMode="decimal" defaultValue={v?.carat ?? ""} placeholder="0.00" aria-invalid={!!e.carat} aria-describedby="carat-error" className={input} />
            <FieldError id="carat-error" messages={e.carat} />
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <label htmlFor="sku" className={label}>SKU <span className={optional}>(optional)</span></label>
          <input id="sku" name="sku" defaultValue={v?.sku ?? ""} placeholder="e.g. JWL-002" aria-invalid={!!e.sku} aria-describedby="sku-error" className={input} />
          <FieldError id="sku-error" messages={e.sku} />
        </div>
      </div>

      <div className="flex items-center justify-between border-y border-line py-3">
        <span className={label}>Metal</span>
        <span className="font-serif text-lg font-semibold">Silver</span>
      </div>

      <label className="flex items-center justify-between gap-3 rounded border border-line bg-white p-4">
        <span className="flex flex-col">
          <span className="text-sm font-semibold">Certificate available</span>
          <span className="text-xs text-stone-600">Extra charge · website says “on request”</span>
        </span>
        <input
          type="checkbox"
          name="certificate_available"
          defaultChecked={v?.certificate_available ?? false}
          className="h-6 w-6 accent-gold"
        />
      </label>

      <div className="flex flex-col gap-3 rounded border border-[#E6D9AE] bg-[#FAF6E8] p-4">
        <span className="font-serif text-xl font-semibold">Website shows “Call for price”</span>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="price" className="text-sm font-semibold">Internal price <span className={optional}>(staff only, optional)</span></label>
          <input id="price" name="price" type="number" min="0" step="0.01" inputMode="decimal" defaultValue={v?.price ?? ""} placeholder="$0" aria-invalid={!!e.price} aria-describedby="price-error" className={input} />
          <FieldError id="price-error" messages={e.price} />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="description" className={label}>Description <span className={optional}>(optional)</span></label>
        <textarea id="description" name="description" rows={4} defaultValue={v?.description ?? ""} placeholder="Origin, cut, color, story…" className="rounded border border-line bg-white p-3 text-base" />
        <FieldError id="description-error" messages={e.description} />
      </div>

      <div className="fixed inset-x-0 bottom-0 border-t border-line bg-white">
        <div className="mx-auto flex max-w-3xl gap-3 px-4 py-3">
          <Link href="/admin?category=jewelry" className="flex h-12 items-center px-2 text-sm font-semibold">
            Cancel
          </Link>
          {mode === "create" ? (
            <>
              <button type="submit" name="intent" value="draft" disabled={pending} className="h-12 flex-1 rounded border border-charcoal bg-white text-sm font-semibold uppercase tracking-[0.06em] disabled:opacity-60">
                Save draft
              </button>
              <button type="submit" name="intent" value="publish" disabled={pending} className="h-12 flex-[2] rounded bg-gold text-sm font-semibold uppercase tracking-[0.06em] text-charcoal disabled:opacity-60">
                {pending ? "Saving…" : "Publish"}
              </button>
            </>
          ) : (
            <button type="submit" disabled={pending} className="h-12 flex-1 rounded bg-gold text-sm font-semibold uppercase tracking-[0.06em] text-charcoal disabled:opacity-60">
              {pending ? "Saving…" : "Save changes"}
            </button>
          )}
        </div>
      </div>
    </form>
  );
}