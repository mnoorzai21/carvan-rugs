"use client";

import { useState, useTransition } from "react";
import { setInquiryStatus } from "./actions";

type Status = "new" | "replied" | "closed";

const btn =
  "flex h-11 items-center justify-center rounded border px-4 text-sm font-semibold uppercase tracking-[0.06em] disabled:opacity-60";

export default function InquiryActions({ id, status }: { id: string; status: Status }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function update(next: Status) {
    setError(null);
    startTransition(async () => {
      const result = await setInquiryStatus(id, next);
      if (result.error) setError(result.error);
    });
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        {status === "new" && (
          <button
            type="button"
            disabled={pending}
            onClick={() => update("replied")}
            className={`${btn} border-gold bg-gold text-charcoal hover:bg-[#9B7F2D]`}
          >
            Mark replied
          </button>
        )}
        {status !== "closed" && (
          <button
            type="button"
            disabled={pending}
            onClick={() => update("closed")}
            className={`${btn} border-charcoal bg-white hover:bg-charcoal hover:text-white`}
          >
            Close
          </button>
        )}
        {status !== "new" && (
          <button
            type="button"
            disabled={pending}
            onClick={() => update("new")}
            className={`${btn} border-line bg-white hover:border-charcoal`}
          >
            Mark as new
          </button>
        )}
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}