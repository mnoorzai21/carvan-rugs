import { Suspense } from "react";
import ItemList from "@/components/ItemList";

export const metadata = {
  title: "Items",
};

export default function ItemsPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col gap-8 px-6 py-16">
      <h1 className="font-serif text-4xl font-semibold">Items from the database</h1>
      <Suspense fallback={<p className="text-stone-600">Loading items…</p>}>
        <ItemList />
      </Suspense>
    </main>
  );
}