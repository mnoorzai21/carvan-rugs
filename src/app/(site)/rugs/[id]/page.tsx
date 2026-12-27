import { Suspense } from "react";
import RugDetail from "./RugDetail";

export const metadata = {
  title: "Rug",
};

export default function RugPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Suspense fallback={<p className="text-stone-600">Loading rug…</p>}>
        <RugDetail params={params} />
      </Suspense>
    </div>
  );
}