import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import ItemActions from "./ItemActions";
import CldImage from "@/components/CldImage";

const CATEGORIES = [
  { value: "rug", label: "Rugs" },
  { value: "jewelry", label: "Jewelry" },
];

const STATUSES = [
  { value: "for_sale", label: "For sale" },
  { value: "on_hold", label: "On hold" },
  { value: "sold", label: "Sold" },
  { value: "draft", label: "Drafts" },
];

const STATUS_CHIP: Record<string, string> = {
  for_sale: "bg-[#E3F1E7] text-[#1E6B3A]",
  on_hold: "bg-[#FBEFD9] text-[#8A5300]",
  sold: "bg-stone-200 text-stone-700",
  draft: "bg-sand text-stone-700",
};

type Props = {
  searchParams: Promise<{ category?: string; status?: string }>;
};

export default async function Inventory({ searchParams }: Props) {
  await connection();

  const params = await searchParams;
  const category = CATEGORIES.some((c) => c.value === params.category)
    ? params.category!
    : "rug";
  const status = STATUSES.some((s) => s.value === params.status)
    ? params.status!
    : "for_sale";

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: items, error } = await supabase
    .from("items")
    .select(
      "id, title, status, price, show_price, size_label, material, jewelry_type, main_stone, item_images(url, position)",
    )
    .eq("category", category)
    .eq("status", status)
    .order("created_at", { ascending: false })
    .order("position", { referencedTable: "item_images" })
    .limit(1, { referencedTable: "item_images" });

  return (
    <div className="flex flex-col gap-5">
      <nav aria-label="Category" className="flex gap-6 border-b border-line">
        {CATEGORIES.map((c) => {
          const active = c.value === category;
          return (
            <Link
              key={c.value}
              href={`/admin?category=${c.value}&status=${status}`}
              aria-current={active ? "page" : undefined}
              className={`-mb-px border-b-2 px-1 pb-2 text-sm font-semibold ${active
                  ? "border-gold text-charcoal"
                  : "border-transparent text-stone-600"
                }`}
            >
              {c.label}
            </Link>
          );
        })}
      </nav>

      <nav aria-label="Status" className="grid grid-cols-4 gap-1.5 sm:flex sm:flex-wrap sm:gap-2">
        {STATUSES.map((s) => {
          const active = s.value === status;
          return (
            <Link
              key={s.value}
              href={`/admin?category=${category}&status=${s.value}`}
              aria-current={active ? "page" : undefined}
              className={`flex h-11 items-center justify-center whitespace-nowrap rounded px-1 text-xs font-semibold uppercase tracking-[0.04em] sm:px-4 sm:tracking-[0.06em] ${active
                ? "bg-charcoal text-white"
                : "border border-line bg-white text-charcoal"
                }`}
            >
              {s.label}
            </Link>
          );
        })}
      </nav>

      <Link
        href={category === "rug" ? "/admin/new/rug" : "/admin/new/jewelry"}
        className="flex h-12 items-center justify-center gap-2 rounded bg-charcoal text-sm font-semibold uppercase tracking-[0.08em] text-white"
      >
        <span aria-hidden="true" className="text-lg text-gold-light">+</span>
        {category === "rug" ? "Add rug" : "Add jewelry"}
      </Link>

      {error && (
        <p role="alert" className="text-red-700">
          Could not load inventory: {error.message}
        </p>
      )}

      {!error && items?.length === 0 && (
        <p className="text-stone-600">Nothing here yet.</p>
      )}

      <ul className="grid gap-3 sm:grid-cols-2">
        {items?.map((item) => {
          const detail =
            category === "rug"
              ? [item.size_label, item.material].filter(Boolean).join(" · ")
              : [item.jewelry_type, item.main_stone].filter(Boolean).join(" · ");

          const priceText = !item.show_price
            ? "Call for price"
            : item.price != null
              ? `$${Number(item.price).toLocaleString()}`
              : "No price yet";

          const statusLabel =
            STATUSES.find((s) => s.value === item.status)?.label ?? item.status;

          return (
            <li
              key={item.id}
              className="flex flex-col gap-3 rounded border border-line bg-white p-3"
            >
              <div className="flex gap-3">
                {item.item_images?.[0] ? (
                  <CldImage
                    src={item.item_images[0].url}
                    alt={item.title}
                    transform="c_fill,w_176,h_224"
                    className="h-28 w-22 shrink-0 rounded-sm object-cover"
                  />
                ) : (
                  <div className="flex h-28 w-22 shrink-0 items-center justify-center rounded-sm bg-sand text-xs text-stone-500">
                    No photo
                  </div>
                )}
                <div className="flex min-w-0 flex-col gap-1">
                  <span
                    className={`self-start rounded-sm px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] ${STATUS_CHIP[item.status] ?? ""
                      }`}
                  >
                    {statusLabel}
                  </span>
                  <h2 className="font-serif text-xl font-semibold leading-tight">
                    {item.title}
                  </h2>
                  {detail && <p className="text-sm text-stone-600">{detail}</p>}
                  <p className="mt-auto font-serif text-lg font-bold text-gold-dark">
                    {priceText}
                  </p>
                </div>
              </div>
              <ItemActions itemId={item.id} title={item.title} status={item.status} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}