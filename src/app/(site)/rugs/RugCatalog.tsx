import Form from "next/form";
import Link from "next/link";
import { connection } from "next/server";
import RugCard from "@/components/site/RugCard";
import { RUG_COLORS, RUG_SIZES, RUG_STYLES } from "@/lib/options";
import { createPublicClient } from "@/lib/supabase/public";

const SORTS = [
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
];

export type RugFilters = {
  style?: string;
  size?: string;
  color?: string;
  sort?: string;
};

// Only accept values from our lists; anything else is ignored
function pick(value: string | undefined, allowed: readonly string[]) {
  return value && allowed.includes(value) ? value : "";
}

const label =
  "text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark";
const select =
  "h-12 w-full rounded border border-line bg-white px-3 text-base";

export default async function RugCatalog({
  searchParams,
}: {
  searchParams: Promise<RugFilters>;
}) {
  await connection();

  const params = await searchParams;
  const style = pick(params.style, RUG_STYLES);
  const size = pick(params.size, RUG_SIZES);
  const color = pick(params.color, RUG_COLORS);
  const sort = pick(params.sort, SORTS.map((s) => s.value)) || "newest";
  const hasFilters = Boolean(style || size || color);

  const supabase = createPublicClient();
  let query = supabase
    .from("items")
    .select("id, title, size_label, price:public_price, show_price, status, item_images(url, position)", {
      count: "exact",
    })
    .eq("category", "rug")
    .in("status", ["for_sale", "on_hold"]);

  if (style) query = query.eq("rug_style", style);
  if (size) query = query.eq("size_label", size);
  if (color) query = query.contains("colors", [color]);

  if (sort === "price_asc") {
    query = query.order("public_price", { ascending: true, nullsFirst: false });
  } else if (sort === "price_desc") {
    query = query.order("public_price", { ascending: false, nullsFirst: false });
  } else {
    query = query.order("created_at", { ascending: false });
  }

  const { data: rugs, count, error } = await query
    .order("position", { referencedTable: "item_images" })
    .limit(1, { referencedTable: "item_images" })
    .limit(48);

  return (
    <div className="flex flex-col gap-8">
      <Form
        action="/rugs"
        key={`${style}|${size}|${color}|${sort}`}
        className="grid gap-4 border-y border-line py-6 sm:grid-cols-2 lg:grid-cols-5 lg:items-end"
      >
        <div className="flex flex-col gap-1.5">
          <label htmlFor="style" className={label}>Style</label>
          <select id="style" name="style" defaultValue={style} className={select}>
            <option value="">All styles</option>
            {RUG_STYLES.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="size" className={label}>Size</label>
          <select id="size" name="size" defaultValue={size} className={select}>
            <option value="">All sizes</option>
            {RUG_SIZES.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="color" className={label}>Color</label>
          <select id="color" name="color" defaultValue={color} className={select}>
            <option value="">All colors</option>
            {RUG_COLORS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="sort" className={label}>Sort by</label>
          <select id="sort" name="sort" defaultValue={sort} className={select}>
            {SORTS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
        <div className="flex gap-2">
          <button
            type="submit"
            className="h-12 flex-1 rounded bg-charcoal text-sm font-semibold uppercase tracking-[0.08em] text-white"
          >
            Apply
          </button>
          {hasFilters && (
            <Link
              href="/rugs"
              className="flex h-12 items-center px-3 text-sm font-semibold text-gold-dark hover:underline"
            >
              Clear
            </Link>
          )}
        </div>
      </Form>
      <h2 className="sr-only">Rugs for sale</h2>
      <p className="text-sm text-stone-600" aria-live="polite">
        {count ?? 0} {count === 1 ? "rug" : "rugs"}
      </p>

      {error && (
        <p role="alert" className="text-red-700">
          We couldn&apos;t load the rugs right now. Please try again in a moment.
        </p>
      )}

      {!error && rugs && rugs.length === 0 ? (
        <div className="flex flex-col items-center gap-3 border border-line bg-white px-6 py-16 text-center">
          <p className="font-serif text-2xl font-semibold">No rugs match these filters</p>
          <p className="text-stone-600">
            Try fewer filters, or visit the showroom to see the full collection.
          </p>
          <Link
            href="/rugs"
            className="mt-2 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-gold-dark hover:underline"
          >
            Show all rugs
          </Link>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {rugs?.map((rug) => (
            <li key={rug.id}>
              <RugCard rug={rug} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}