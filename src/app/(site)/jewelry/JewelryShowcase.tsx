import Link from "next/link";
import { connection } from "next/server";
import JewelryCard from "@/components/site/JewelryCard";
import { JEWELRY_STONES } from "@/lib/options";
import { createPublicClient } from "@/lib/supabase/public";

const KINDS = [
  { value: "", label: "All" },
  { value: "piece", label: "Jewelry" },
  { value: "loose_stone", label: "Loose stones" },
];

export type JewelryFilters = {
  kind?: string;
  stone?: string;
};

function hrefFor(kind: string, stone: string) {
  const params = new URLSearchParams();
  if (kind) params.set("kind", kind);
  if (stone) params.set("stone", stone);
  const query = params.toString();
  return query ? `/jewelry?${query}` : "/jewelry";
}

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

const label =
  "text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark";

export default async function JewelryShowcase({
  searchParams,
}: {
  searchParams: Promise<JewelryFilters>;
}) {
  await connection();

  const params = await searchParams;
  const kind =
    params.kind === "piece" || params.kind === "loose_stone" ? params.kind : "";
  const stone = (JEWELRY_STONES as readonly string[]).includes(params.stone ?? "")
    ? params.stone!
    : "";

  const supabase = createPublicClient();
  let query = supabase
    .from("items")
    .select(
      "id, title, status, jewelry_kind, jewelry_type, main_stone, carat, item_images(url, position)",
      { count: "exact" },
    )
    .eq("category", "jewelry")
    .in("status", ["for_sale", "on_hold"]);

  if (kind) query = query.eq("jewelry_kind", kind);
  if (stone) query = query.eq("main_stone", stone);

  const { data: items, count, error } = await query
    .order("created_at", { ascending: false })
    .order("position", { referencedTable: "item_images" })
    .limit(1, { referencedTable: "item_images" })
    .limit(48);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 border-y border-line py-6">
        <div className="flex flex-col gap-2">
          <span className={label}>Show</span>
          <nav aria-label="Filter by type" className="flex flex-wrap gap-2">
            {KINDS.map((k) => (
              <Chip key={k.label} href={hrefFor(k.value, stone)} active={kind === k.value}>
                {k.label}
              </Chip>
            ))}
          </nav>
        </div>
        <div className="flex flex-col gap-2">
          <span className={label}>Stone</span>
          <nav aria-label="Filter by stone" className="flex flex-wrap gap-2">
            <Chip href={hrefFor(kind, "")} active={stone === ""}>All stones</Chip>
            {JEWELRY_STONES.map((s) => (
              <Chip key={s} href={hrefFor(kind, s)} active={stone === s}>
                {s}
              </Chip>
            ))}
          </nav>
        </div>
      </div>
      <h2 className="sr-only">Jewelry and loose stones</h2>
      <p className="text-sm text-stone-600" aria-live="polite">
        {count ?? 0} {count === 1 ? "piece" : "pieces"}
      </p>

      {error && (
        <p role="alert" className="text-red-700">
          We couldn&apos;t load the jewelry right now. Please try again in a moment.
        </p>
      )}

      {!error && items && items.length === 0 ? (
        <div className="flex flex-col items-center gap-3 border border-line bg-white px-6 py-16 text-center">
          <p className="font-serif text-2xl font-semibold">Nothing here right now</p>
          <p className="text-stone-600">
            Try another stone, or ask us. We may have it in the showroom.
          </p>
          <Link
            href="/jewelry"
            className="mt-2 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-gold-dark hover:underline"
          >
            Show all jewelry
          </Link>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {items?.map((item) => (
            <li key={item.id}>
              <JewelryCard item={item} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}