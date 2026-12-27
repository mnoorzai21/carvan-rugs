import { Suspense } from "react";
import EditItem from "./EditItem";

export const metadata = {
  title: "Edit item",
};

type Props = {
  params: Promise<{ id: string }>;
};

export default function EditItemPage({ params }: Props) {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-8">
      <Suspense fallback={<p className="text-stone-600">Loading item…</p>}>
        <EditItem params={params} />
      </Suspense>
    </main>
  );
}