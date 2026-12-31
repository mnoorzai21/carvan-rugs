import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import PhotoGallery from "@/components/site/PhotoGallery";
import RugCard from "@/components/site/RugCard";
import { formatPrice } from "@/lib/format";
import { CONTACT, SITE_URL } from "@/lib/site";
import { createPublicClient } from "@/lib/supabase/public";
import InquiryForm from "@/components/site/InquiryForm";
import JsonLd from "@/components/site/JsonLd";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const primaryBtn =
  "flex h-12 items-center justify-center rounded bg-gold px-6 text-sm font-semibold uppercase tracking-[0.08em] text-charcoal hover:bg-[#9B7F2D]";
const outlineBtn =
  "flex h-12 items-center justify-center rounded border border-charcoal px-6 text-sm font-semibold uppercase tracking-[0.08em] hover:bg-charcoal hover:text-white";

export default async function RugDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;
  if (!UUID.test(id)) notFound();

  const supabase = createPublicClient();
  const { data: rug } = await supabase
    .from("items")
    .select(
      "id, title, status, price:public_price, show_price, rug_style, size_label, age, material, dyes, colors, sku, description, item_images(url, alt_text, position)",
    )
    .eq("id", id)
    .eq("category", "rug")
    .order("position", { referencedTable: "item_images" })
    .maybeSingle();

  if (!rug) notFound();

  const { data: more } = await supabase
    .from("items")
    .select("id, title, size_label, price:public_price, show_price, item_images(url, position)")
    .eq("category", "rug")
    .eq("status", "for_sale")
    .neq("id", rug.id)
    .order("created_at", { ascending: false })
    .order("position", { referencedTable: "item_images" })
    .limit(1, { referencedTable: "item_images" })
    .limit(4);

  const isSold = rug.status === "sold";
  const isReserved = rug.status === "on_hold";

  const details = (
    [
      ["Style", rug.rug_style],
      ["Size", rug.size_label],
      ["Age", rug.age],
      ["Material", rug.material],
      ["Dyes", rug.dyes],
      ["Colors", rug.colors?.length ? rug.colors.join(", ") : null],
      ["SKU", rug.sku],
    ] as [string, string | null][]
  ).filter(([, value]) => value);

  const message = `Hello Carvan, I'm interested in the ${rug.title}${rug.size_label ? ` (${rug.size_label})` : ""
    }: ${SITE_URL}/rugs/${rug.id}`;
  const askHref = `${CONTACT.whatsappHref}?text=${encodeURIComponent(message)}`;

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: rug.title,
    description: rug.description ?? undefined,
    sku: rug.sku ?? undefined,
    image: (rug.item_images ?? []).map((img) => img.url),
    ...(rug.price && !isSold
      ? {
        offers: {
          "@type": "Offer",
          price: rug.price,
          priceCurrency: "USD",
          availability: isReserved
            ? "https://schema.org/LimitedAvailability"
            : "https://schema.org/InStock",
          url: `${SITE_URL}/rugs/${rug.id}`,
        },
      }
      : {}),
  };

  return (
    <div className="flex flex-col gap-10">
      <JsonLd data={productLd} />
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-stone-600">
          <li><Link href="/" className="hover:text-charcoal hover:underline">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/rugs" className="hover:text-charcoal hover:underline">Rugs</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-charcoal">{rug.title}</li>
        </ol>
      </nav>

      <div className="grid gap-10 md:grid-cols-2">
        <PhotoGallery photos={rug.item_images ?? []} title={rug.title} />

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            {(isSold || isReserved) && (
              <span className="self-start rounded-sm bg-charcoal px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-white">
                {isSold ? "Sold" : "Reserved"}
              </span>
            )}
            <h1 className="font-serif text-4xl font-semibold leading-tight md:text-5xl">
              {rug.title}
            </h1>
            {!isSold && (
              <p className="font-serif text-2xl font-bold text-gold-dark">
                {formatPrice(rug.price, rug.show_price)}
              </p>
            )}
          </div>

          {isSold ? (
            <p className="text-stone-600">
              This rug has found a new home. Ask us about similar pieces.
            </p>
          ) : isReserved ? (
            <p className="text-stone-600">
              This rug is currently reserved. Ask us if it becomes available,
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

          {rug.description && (
            <div className="flex flex-col gap-2">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
                About this rug
              </h2>
              <p className="whitespace-pre-line leading-relaxed text-stone-700">
                {rug.description}
              </p>
            </div>
          )}
        </div>
      </div>

      <section className="max-w-2xl border-t border-line pt-10">
        <InquiryForm
          itemId={rug.id}
          heading="Ask about this rug"
          defaultMessage={`Hello, I'm interested in the ${rug.title}. `}
        />
      </section>

      {more && more.length > 0 && (
        <section aria-labelledby="more-heading" className="flex flex-col gap-6 border-t border-line pt-10">
          <h2 id="more-heading" className="font-serif text-3xl font-semibold">
            More rugs
          </h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
            {more.map((item) => (
              <li key={item.id}>
                <RugCard rug={item} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}