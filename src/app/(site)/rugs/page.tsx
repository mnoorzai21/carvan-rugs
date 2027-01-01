import type { Metadata } from "next";
import { Suspense } from "react";
import RugCatalog, { type RugFilters } from "./RugCatalog";
import CardGridSkeleton from "@/components/site/CardGridSkeleton";

export const metadata: Metadata = {
  title: "Rugs",
  description:
    "Hand-knotted Afghan rugs: Chobi, Ziegler, Kazak, Turkmen and more. Each one is unique.",
};

export default function RugsPage({
  searchParams,
}: {
  searchParams: Promise<RugFilters>;
}) {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
          The collection
        </p>
        <h1 className="font-serif text-5xl font-semibold">Rugs</h1>
        <p className="max-w-xl text-stone-600">
          Hand-knotted in Afghanistan with hand-spun wool and natural dyes.
          Each rug is one of a kind. Visit the showroom to see them in person.
        </p>
      </div>
      <Suspense fallback={<CardGridSkeleton />}>
        <RugCatalog searchParams={searchParams} />
      </Suspense>
    </div>
  );
}