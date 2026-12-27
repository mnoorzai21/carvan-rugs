"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { deleteItem, duplicateItem } from "./item-actions";

type Props = {
  itemId: string;
  itemTitle: string;
  isOwner: boolean;
};

export default function ItemDangerZone({ itemId, itemTitle, isOwner }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");

  function handleDuplicate() {
    setError("");
    startTransition(async () => {
      const result = await duplicateItem(itemId);
      if (result.error) {
        setError(result.error);
      } else {
        router.push(`/admin/items/${result.id}/edit`);
      }
    });
  }

  function handleDelete() {
    const ok = window.confirm(
      `Delete "${itemTitle}" permanently?\n\nThis also deletes its photos and can't be undone.`,
    );
    if (!ok) return;

    setError("");
    startTransition(async () => {
      const result = await deleteItem(itemId);
      if (result.error) {
        setError(result.error);
      } else {
        router.push(`/admin?category=${result.category}`);
      }
    });
  }

  return (
    <section
      aria-labelledby="more-actions"
      className="flex flex-col gap-3 border-t border-line pb-28 pt-6"
    >
      <h2
        id="more-actions"
        className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark"
      >
        More actions
      </h2>

      <div className="flex flex-col gap-1">
        <button
          type="button"
          onClick={handleDuplicate}
          disabled={pending}
          className="h-12 rounded border border-charcoal bg-white text-sm font-semibold uppercase tracking-[0.06em] disabled:opacity-60"
        >
          {pending ? "Working…" : "Duplicate"}
        </button>
        <p className="text-xs text-stone-500">
          Creates a draft copy (without photos), handy for similar pieces.
        </p>
      </div>

      {isOwner && (
        <button
          type="button"
          onClick={handleDelete}
          disabled={pending}
          className="flex h-12 items-center justify-center gap-2 text-sm font-semibold text-red-700 disabled:opacity-60"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
          </svg>
          Delete permanently
        </button>
      )}

      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </section>
  );
}