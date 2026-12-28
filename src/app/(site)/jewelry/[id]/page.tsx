import { Suspense } from "react";
import JewelryDetail from "./JewelryDetail";

export const metadata = {
  title: "Jewelry",
};

export default function JewelryItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Suspense fallback={<p className="text-stone-600">Loading…</p>}>
        <JewelryDetail params={params} />
      </Suspense>
    </div>
  );
}