import { createClient } from "@/lib/supabase/server";

export default async function ItemList() {
  const supabase = await createClient();

  const { data: items, error } = await supabase
    .from("items")
    .select("id, title, category, status, size_label, jewelry_type, main_stone")
    .order("created_at", { ascending: false });

  if (error) {
    return <p className="text-red-700">Could not load items: {error.message}</p>;
  }

  if (!items || items.length === 0) {
    return <p className="text-stone-600">No items yet.</p>;
  }

  return (
    <ul className="grid w-full gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.id} className="rounded border border-line bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
            {item.category === "rug" ? "Rug" : "Jewelry"} · {item.status.replace("_", " ")}
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold">{item.title}</h2>
          <p className="text-sm text-stone-600">
            {item.category === "rug"
              ? item.size_label
              : `${item.jewelry_type} · ${item.main_stone}`}
          </p>
        </li>
      ))}
    </ul>
  );
}