import { Suspense } from "react";
import Inventory from "./Inventory";

export const metadata = {
  title: "Inventory",
};

type Props = {
  searchParams: Promise<{ category?: string; status?: string }>;
};

export default function AdminPage({ searchParams }: Props) {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-8">
      <h1 className="font-serif text-4xl font-semibold">Inventory</h1>
      <Suspense fallback={<p className="text-stone-600">Loading inventory…</p>}>
        <Inventory searchParams={searchParams} />
      </Suspense>
    </main>
  );
}