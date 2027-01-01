import Link from "next/link";
import { connection } from "next/server";
import SoldCard, { type SoldCardData } from "@/components/site/SoldCard";
import { whatsappLink } from "@/lib/site";
import { outlineBtn, primaryBtn } from "@/lib/styles";
import { createPublicClient } from "@/lib/supabase/public";

const TYPES = [
  { value: "", label: "All" },
  { value: "rug", label: "Rugs" },
  { value: "jewelry", label: "Jewelry" },
];

function Chip({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`flex h-10 items-center rounded px-4 text-sm font-semibold ${active
          ? "bg-charcoal text-white"
          : "border border-line bg-white text-charcoal hover:border-charcoal"
        }`}
    >
      {children}
    </Link>
  );
}

export default async function SoldGallery({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  await connection();
  const params = await searchParams;
  const type = params.type === "rug" || params.type === "jewelry" ? params.type : "";

  const supabase = createPublicClient();
  let query = supabase
    .from("items")
    .select("id, title, category, sold_at, item_images(url, position)")
    .eq("status", "sold")
    .eq("show_in_sold_gallery", true);

  if (type) query = query.eq("category", type);

  const { data, error } = await query
    .order("sold_at", { ascending: false, nullsFirst: false })
    .order("position", { referencedTable: "item_images" })
    .limit(1, { referencedTable: "item_images" })
    .limit(24);

  const items = (data ?? []) as SoldCardData[];

  return (
    <div className="flex flex-col gap-10">
      <nav aria-label="Filter by type" className="flex flex-wrap gap-2 border-y border-line py-6">
        {TYPES.map((t) => (
          <Chip
            key={t.label}
            href={t.value ? `/sold?type=${t.value}` : "/sold"}
            active={type === t.value}
          >
            {t.label}
          </Chip>
        ))}
      </nav>
      <h2 className="sr-only">Recently sold pieces</h2>
      {error && (
        <p role="alert" className="text-red-700">
          We couldn&apos;t load this right now. Please try again in a moment.
        </p>
      )}

      {!error && items.length === 0 ? (
        <p className="border border-line bg-white px-6 py-16 text-center text-stone-600">
          Nothing to show here yet.
        </p>
      ) : (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {items.map((item) => (
            <li key={item.id}>
              <SoldCard item={item} />
            </li>
          ))}
        </ul>
      )}

      <section className="flex flex-col items-start gap-4 border-t border-line pt-10">
        <h2 className="font-serif text-3xl font-semibold">Looking for something similar?</h2>
        <p className="max-w-xl text-stone-600">
          Many of our pieces are one of a kind, but we often have similar styles
          in the showroom. Tell us what you liked and we&apos;ll help you find it.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappLink("Hello Carvan, I saw your recently sold pieces and I'm looking for something similar.")}
            target="_blank"
            rel="noopener noreferrer"
            className={primaryBtn}
          >
            Ask on WhatsApp
          </a>
          <Link href="/visit" className={outlineBtn}>
            Visit the showroom
          </Link>
        </div>
      </section>
    </div>
  );
}