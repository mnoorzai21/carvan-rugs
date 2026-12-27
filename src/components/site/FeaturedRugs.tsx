import Link from "next/link";
import { connection } from "next/server";
import CldImage from "@/components/CldImage";
import { formatPrice } from "@/lib/format";
import { createPublicClient } from "@/lib/supabase/public";

export default async function FeaturedRugs() {
  await connection();

  const supabase = createPublicClient();
  const { data: rugs } = await supabase
    .from("items")
    .select("id, title, size_label, price, show_price, item_images(url, position)")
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
      {rugs.map((rug) => {
        const photo = rug.item_images?.[0];
        return (
          <li key={rug.id}>
            <Link href={`/rugs/${rug.id}`} className="group flex flex-col gap-3">
              <div className="overflow-hidden bg-sand">
                {photo ? (
                  <CldImage
                    src={photo.url}
                    alt={rug.title}
                    transform="c_fill,w_600,h_750"
                    className="aspect-[4/5] w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex aspect-[4/5] w-full items-center justify-center text-sm text-stone-500">
                    Photo coming soon
                  </div>
                )}
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold leading-tight group-hover:text-gold-dark">
                  {rug.title}
                </h3>
                <p className="text-sm text-stone-600">
                  {[rug.size_label, formatPrice(rug.price, rug.show_price)]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}