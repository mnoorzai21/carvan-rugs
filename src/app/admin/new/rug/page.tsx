import RugForm from "./RugForm";
import { createRug } from "./actions";

export const metadata = {
  title: "Add a rug",
};

export default function NewRugPage() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-8">
      <div className="flex flex-col gap-1">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
          New piece
        </span>
        <h1 className="font-serif text-4xl font-semibold">Add a rug</h1>
      </div>
      <RugForm action={createRug} />
    </main>
  );
}