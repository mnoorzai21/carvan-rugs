import type { Metadata } from "next";
import { Suspense } from "react";
import JewelryShowcase, { type JewelryFilters } from "./JewelryShowcase";
import CardGridSkeleton from "@/components/site/CardGridSkeleton";

export const metadata: Metadata = {
  title: "Jewelry",
  description:
    "Afghan ruby, emerald and sapphire set in silver, plus loose stones. Certificates available on request.",
};

export default function JewelryPage({
  searchParams,
}: {
  searchParams: Promise<JewelryFilters>;
}) {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
          Afghan gemstones
        </p>
        <h1 className="font-serif text-5xl font-semibold">Jewelry</h1>
        <p className="max-w-xl text-stone-600">
          Ruby, emerald and sapphire set in silver, plus loose stones.
          Certificates are available on request. Call or WhatsApp us for prices.
        </p>
      </div>
      <Suspense fallback={<CardGridSkeleton aspect="aspect-square" />}>
        <JewelryShowcase searchParams={searchParams} />
      </Suspense>
    </div>
  );
}