import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import InquiryList from "./InquiryList";

export const metadata: Metadata = {
  title: "Messages",
};

export default function InquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-8">
      <Link href="/admin" className="self-start py-2 text-sm font-semibold text-gold-dark hover:underline">
        ← Inventory
      </Link>
      <h1 className="font-serif text-5xl font-semibold">Messages</h1>
      <Suspense fallback={<p className="text-stone-600">Loading messages…</p>}>
        <InquiryList searchParams={searchParams} />
      </Suspense>
    </div>
  );
}