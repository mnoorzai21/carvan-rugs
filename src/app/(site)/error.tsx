"use client";

import Link from "next/link";
import { useEffect } from "react";
import { outlineBtn, primaryBtn } from "@/lib/styles";

export default function SiteError({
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
    <div className="mx-auto flex min-h-[50vh] max-w-2xl flex-col items-center justify-center gap-5 px-4 py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
        Something went wrong
      </p>
      <h1 className="font-serif text-5xl font-semibold">Sorry, this page didn&apos;t load</h1>
      <p className="text-stone-600">
        Please try again. If it keeps happening, call or WhatsApp us and we&apos;ll
        help you right away.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={reset} className={primaryBtn}>
          Try again
        </button>
        <Link href="/" className={outlineBtn}>
          Back to home
        </Link>
      </div>
    </div>
  );
}