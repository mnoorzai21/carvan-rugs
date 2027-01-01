import type { Metadata } from "next";
import { Suspense } from "react";
import PageIntro from "@/components/site/PageIntro";
import SoldGallery from "./SoldGallery";
import CardGridSkeleton from "@/components/site/CardGridSkeleton";

export const metadata: Metadata = {
  title: "Recently sold",
  description:
    "Afghan rugs and gemstone jewelry that recently found a new home through Carvan Rugs & Jewelry.",
};

export default function SoldPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10">
      <PageIntro eyebrow="Recently sold" title="Found a new home">
        A few of the pieces our customers have taken home. Each one was one of a
        kind.
      </PageIntro>
      <Suspense fallback={<CardGridSkeleton aspect="aspect-square" />}>
        <SoldGallery searchParams={searchParams} />
      </Suspense>
    </div>
  );
}