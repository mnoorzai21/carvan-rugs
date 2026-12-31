"use client";
import Link from "next/link";

import { useRef, useState, useTransition } from "react";
import { markSold, setStatus } from "./actions";

type Props = {
  itemId: string;
  title: string;
  status: string;
};

export default function ItemActions({ itemId, title, status }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");

  function run(action: () => Promise<void>) {
    setError("");
    startTransition(async () => {
      try {
        await action();
      } catch (e) {
        setError(e instanceof Error ? e.message : "Something went wrong.");
      }
    });
  }

  const primary =
    "h-11 w-full whitespace-nowrap rounded bg-gold px-3 text-xs font-semibold uppercase tracking-[0.06em] text-charcoal disabled:opacity-60 lg:w-auto lg:flex-1";
  const secondary =
    "h-11 flex-1 whitespace-nowrap rounded border border-charcoal bg-white px-3 text-xs font-semibold uppercase tracking-[0.06em] disabled:opacity-60";

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        {(status === "for_sale" || status === "on_hold") && (
          <button
            type="button"
            className={primary}
            disabled={pending}
            onClick={() => dialogRef.current?.showModal()}
          >
            Mark Sold
          </button>
        )}
        {status === "for_sale" && (
          <button
            type="button"
            className={secondary}
            disabled={pending}
            onClick={() => run(() => setStatus(itemId, "on_hold"))}
          >
            Put on hold
          </button>
        )}
        {status === "on_hold" && (
          <button
            type="button"
            className={secondary}
            disabled={pending}
            onClick={() => run(() => setStatus(itemId, "for_sale"))}
          >
            Back to sale
          </button>
        )}
        {status === "sold" && (
          <button
            type="button"
            className={secondary}
            disabled={pending}
            onClick={() => run(() => setStatus(itemId, "for_sale"))}
          >
            Undo sale
          </button>
        )}
        {status === "draft" && (
          <button
            type="button"
            className={primary}
            disabled={pending}
            onClick={() => run(() => setStatus(itemId, "for_sale"))}
          >
            Publish
          </button>
        )}
        <Link
          href={`/admin/items/${itemId}/edit`}
          className={`${secondary} flex items-center justify-center`}
        >
          Edit
        </Link>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby={`sold-title-${itemId}`}
        className="m-auto w-[min(92vw,26rem)] rounded-md bg-white p-0 backdrop:bg-black/50"
      >
        <form
          action={(formData) =>
            run(async () => {
              await markSold(formData);
              dialogRef.current?.close();
            })
          }
          className="flex flex-col gap-4 p-6"
        >
          <input type="hidden" name="itemId" value={itemId} />

          <div>
            <h2
              id={`sold-title-${itemId}`}
              className="font-serif text-2xl font-semibold"
            >
              Mark as sold?
            </h2>
            <p className="text-sm text-stone-600">{title}</p>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
              Final sale price{" "}
              <span className="font-normal normal-case tracking-normal text-stone-500">
                (optional, for your records)
              </span>
            </span>
            <input
              name="soldPrice"
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              placeholder="$0"
              className="h-12 rounded border border-line px-3 text-base"
            />
          </label>

          <label className="flex items-center justify-between gap-3 rounded bg-sand p-3">
            <span className="flex flex-col">
              <span className="text-sm font-semibold">Show in “Recently Sold”</span>
              <span className="text-xs text-stone-600">
                Stays on the website as a sold example
              </span>
            </span>
            <input
              name="showInGallery"
              type="checkbox"
              defaultChecked
              className="h-6 w-6 accent-gold"
            />
          </label>

          <div className="flex flex-col gap-2">
            <button
              type="submit"
              disabled={pending}
              className="h-12 w-full rounded bg-gold text-sm font-semibold uppercase tracking-[0.06em] text-charcoal disabled:opacity-60"
            >
              {pending ? "Saving…" : "Yes, mark as sold"}
            </button>
            <button
              type="button"
              className="h-11 text-sm font-semibold"
              onClick={() => dialogRef.current?.close()}
            >
              Cancel
            </button>
          </div>

          <p className="text-center text-xs text-stone-500">
            You can undo this anytime from the Sold tab.
          </p>
        </form>
      </dialog>
    </div>
  );
}