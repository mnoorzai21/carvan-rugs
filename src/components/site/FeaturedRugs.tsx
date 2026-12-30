import { connection } from "next/server";
import RugCard from "@/components/site/RugCard";
import { createPublicClient } from "@/lib/supabase/public";

export default async function FeaturedRugs() {
  await connection();

  const supabase = createPublicClient();
  const { data: rugs } = await supabase
    .from("items")
    .select("id, title, size_label, price:public_price, show_price, item_images(url, position)")
    .eq("category", "rug")
    .eq("status", "for_sale")
    .order("created_at", { ascending: false })
    .order("position", { referencedTable: "item_images" })
    .limit(1, { referencedTable: "item_images" })
    .limit(4);

  if (!rugs || rugs.length === 0) {
    return (
      <p className="text-stone-600">
        New rugs are arriving soon. Visit the showroom to see the full collection.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
      {rugs.map((rug) => (
        <li key={rug.id}>
          <RugCard rug={rug} />
        </li>
      ))}
    </ul>
  );
}