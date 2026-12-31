import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import JewelryCard, { jewelrySubtitle } from "@/components/site/JewelryCard";
import PhotoGallery from "@/components/site/PhotoGallery";
import { CONTACT, SITE_URL } from "@/lib/site";
import { createPublicClient } from "@/lib/supabase/public";
import InquiryForm from "@/components/site/InquiryForm";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const primaryBtn =
  "flex h-12 items-center justify-center rounded bg-gold px-6 text-sm font-semibold uppercase tracking-[0.08em] text-charcoal hover:bg-[#9B7F2D]";
const outlineBtn =
  "flex h-12 items-center justify-center rounded border border-charcoal px-6 text-sm font-semibold uppercase tracking-[0.08em] hover:bg-charcoal hover:text-white";

export default async function JewelryDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;
  if (!UUID.test(id)) notFound();

  const supabase = createPublicClient();
  const { data: item } = await supabase
    .from("items")
    .select(
      "id, title, status, jewelry_kind, jewelry_type, main_stone, carat, weight_g, size_or_length, certificate_available, sku, description, item_images(url, alt_text, position)",
    )
    .eq("id", id)
    .eq("category", "jewelry")
    .order("position", { referencedTable: "item_images" })
    .maybeSingle();

  if (!item) notFound();

  const { data: more } = await supabase
    .from("items")
    .select("id, title, jewelry_kind, jewelry_type, main_stone, carat, item_images(url, position)")
    .eq("category", "jewelry")
    .eq("status", "for_sale")
    .neq("id", item.id)
    .order("created_at", { ascending: false })
    .order("position", { referencedTable: "item_images" })
    .limit(1, { referencedTable: "item_images" })
    .limit(4);

  const isLoose = item.jewelry_kind === "loose_stone";
  const isSold = item.status === "sold";
  const isReserved = item.status === "on_hold";

  const details = (
    [
      ["Type", isLoose ? "Loose stone" : item.jewelry_type],
      ["Main stone", item.main_stone],
      ["Metal", isLoose ? null : "Silver"],
      ["Carat", item.carat ? `${item.carat} ct` : null],
      ["Weight", item.weight_g ? `${item.weight_g} g` : null],
      ["Size / length", item.size_or_length],
      ["Certificate", item.certificate_available ? "Available on request" : null],
      ["SKU", item.sku],
    ] as [string, string | null][]
  ).filter(([, value]) => value);

  const message = `Hello Carvan, I'd like the price of the ${item.title}: ${SITE_URL}/jewelry/${item.id}`;
  const askHref = `${CONTACT.whatsappHref}?text=${encodeURIComponent(message)}`;

  return (
    <div className="flex flex-col gap-10">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-stone-600">
          <li><Link href="/" className="hover:text-charcoal hover:underline">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/jewelry" className="hover:text-charcoal hover:underline">Jewelry</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-charcoal">{item.title}</li>
        </ol>
      </nav>

      <div className="grid gap-10 md:grid-cols-2">
        <PhotoGallery photos={item.item_images ?? []} title={item.title} />

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            {(isSold || isReserved) && (
              <span className="self-start rounded-sm bg-charcoal px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-white">
                {isSold ? "Sold" : "Reserved"}
              </span>
            )}
            <h1 className="font-serif text-4xl font-semibold leading-tight md:text-5xl">
              {item.title}
            </h1>
            <p className="text-stone-600">{jewelrySubtitle(item)}</p>
            {!isSold && (
              <p className="font-serif text-2xl font-bold text-gold-dark">Call for price</p>
            )}
          </div>

          {isSold ? (
            <p className="text-stone-600">
              This piece has found a new home. Ask us about similar pieces.
            </p>
          ) : isReserved ? (
            <p className="text-stone-600">
              This piece is currently reserved. Ask us if it becomes available,
              or about similar pieces.
            </p>
          ) : null}

          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={askHref} target="_blank" rel="noopener noreferrer" className={`${primaryBtn} sm:flex-1`}>
              Ask on WhatsApp
            </a>
            <a href={CONTACT.phoneHref} className={`${outlineBtn} sm:flex-1`}>
              Call
            </a>
          </div>
          <Link href="/visit" className="text-sm font-semibold text-gold-dark hover:underline">
            Prefer to see it in person? Visit the showroom →
          </Link>

          {details.length > 0 && (
            <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-line py-6">
              {details.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
                    {label}
                  </dt>
                  <dd className="mt-1">{value}</dd>
                </div>
              ))}
            </dl>
          )}

          {item.description && (
            <div className="flex flex-col gap-2">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
                About this piece
              </h2>
              <p className="whitespace-pre-line leading-relaxed text-stone-700">
                {item.description}
              </p>
            </div>
          )}
        </div>
      </div>

      <section className="max-w-2xl border-t border-line pt-10">
        <InquiryForm
          itemId={item.id}
          heading="Ask about this piece"
          defaultMessage={`Hello, I'd like the price of the ${item.title}. `}
        />
      </section>

      {more && more.length > 0 && (
        <section aria-labelledby="more-heading" className="flex flex-col gap-6 border-t border-line pt-10">
          <h2 id="more-heading" className="font-serif text-3xl font-semibold">
            More jewelry
          </h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
            {more.map((piece) => (
              <li key={piece.id}>
                <JewelryCard item={piece} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}