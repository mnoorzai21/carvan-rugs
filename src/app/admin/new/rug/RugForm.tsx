"use client";

import Link from "next/link";
import { useActionState } from "react";
import {
  RUG_AGES,
  RUG_COLORS,
  RUG_DYES,
  RUG_MATERIALS,
  RUG_SIZES,
  RUG_STYLES,
} from "@/lib/options";
import type { RugFormState, RugFormValues } from "@/lib/validation/rug";

type Props = {
  action: (state: RugFormState, formData: FormData) => Promise<RugFormState>;
  initialValues?: RugFormValues;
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

export default function RugForm({ action, initialValues, mode = "create" }: Props) {
  const [state, formAction, pending] = useActionState(action, {});
  const v = state.values ?? initialValues;
  const e = state.errors ?? {};

  return (
    <form action={formAction} className="flex flex-col gap-5 pb-28">
      {state.message && (
        <p role="alert" className="rounded bg-red-50 p-3 text-sm text-red-800">
          {state.message}
        </p>
      )}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="title" className={label}>Name</label>
        <input
          id="title"
          name="title"
          defaultValue={v?.title ?? ""}
          placeholder="e.g. Chobi Ziegler"
          aria-invalid={!!e.title}
          aria-describedby="title-error"
          className={input}
        />
        <FieldError id="title-error" messages={e.title} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="rug_style" className={label}>Style</label>
          <select id="rug_style" name="rug_style" defaultValue={v?.rug_style || RUG_STYLES[0]} aria-invalid={!!e.rug_style} className={input}>
            {RUG_STYLES.map((o) => <option key={o}>{o}</option>)}
          </select>
          <FieldError id="rug_style-error" messages={e.rug_style} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="size_label" className={label}>Size</label>
          <select id="size_label" name="size_label" defaultValue={v?.size_label || "8' x 10'"} aria-invalid={!!e.size_label} className={input}>
            {RUG_SIZES.map((o) => <option key={o}>{o}</option>)}
          </select>
          <FieldError id="size_label-error" messages={e.size_label} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="age" className={label}>Age</label>
          <select id="age" name="age" defaultValue={v?.age || RUG_AGES[0]} className={input}>
            {RUG_AGES.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="material" className={label}>Material</label>
          <select id="material" name="material" defaultValue={v?.material || RUG_MATERIALS[0]} className={input}>
            {RUG_MATERIALS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="dyes" className={label}>Dyes</label>
          <select id="dyes" name="dyes" defaultValue={v?.dyes || RUG_DYES[0]} className={input}>
            {RUG_DYES.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="sku" className={label}>SKU <span className={optional}>(optional)</span></label>
          <input id="sku" name="sku" defaultValue={v?.sku ?? ""} placeholder="e.g. RUG-004" aria-invalid={!!e.sku} aria-describedby="sku-error" className={input} />
          <FieldError id="sku-error" messages={e.sku} />
        </div>
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className={`${label} mb-2`}>Main colors <span className={optional}>(up to 4)</span></legend>
        <div className="flex flex-wrap gap-2">
          {RUG_COLORS.map((color) => (
            <label
              key={color}
              className="flex h-10 cursor-pointer items-center gap-2 rounded border border-line bg-white px-3 text-sm has-[:checked]:border-2 has-[:checked]:border-charcoal has-[:checked]:font-semibold"
            >
              <input
                type="checkbox"
                name="colors"
                value={color}
                defaultChecked={v?.colors.includes(color) ?? false}
                className="h-4 w-4 accent-gold"
              />
              {color}
            </label>
          ))}
        </div>
        <FieldError id="colors-error" messages={e.colors} />
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="price" className={label}>Price <span className={optional}>(USD, optional)</span></label>
        <input id="price" name="price" type="number" min="0" step="0.01" inputMode="decimal" defaultValue={v?.price ?? ""} placeholder="$0" aria-invalid={!!e.price} aria-describedby="price-error" className={input} />
        <FieldError id="price-error" messages={e.price} />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="description" className={label}>Description <span className={optional}>(optional)</span></label>
        <textarea id="description" name="description" rows={4} defaultValue={v?.description ?? ""} placeholder="Origin, condition, story…" className="rounded border border-line bg-white p-3 text-base" />
        <FieldError id="description-error" messages={e.description} />
      </div>

      <div className="fixed inset-x-0 bottom-0 border-t border-line bg-white">
        <div className="mx-auto flex max-w-3xl gap-3 px-4 py-3">
          <Link href="/admin?category=rug" className="flex h-12 items-center px-2 text-sm font-semibold">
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