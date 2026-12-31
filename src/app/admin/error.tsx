"use client";

import { useEffect } from "react";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-5xl flex-col items-start gap-4 px-4 py-16">
      <h1 className="font-serif text-4xl font-semibold">Something went wrong</h1>
      <p className="text-stone-600">
        This page couldn&apos;t load. Try again, and if it keeps happening, check
        your internet connection.
      </p>
      {error.digest && (
        <p className="text-sm text-stone-500">Error code: {error.digest}</p>
      )}
      <button
        type="button"
        onClick={reset}
        className="h-11 rounded bg-charcoal px-5 text-sm font-semibold uppercase tracking-[0.08em] text-white"
      >
        Try again
      </button>
    </div>
  );
}