import type { Metadata } from "next";
import { Suspense } from "react";
import { jewelrySubtitle } from "@/components/site/JewelryCard";
import { excerpt, shareImage, UUID_RE } from "@/lib/seo";
import { createPublicClient } from "@/lib/supabase/public";
import JewelryDetail from "./JewelryDetail";
import DetailSkeleton from "@/components/site/DetailSkeleton";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  if (!UUID_RE.test(id)) return { title: "Jewelry not found" };

  const supabase = createPublicClient();
  const { data: item } = await supabase
    .from("items")
    .select("title, jewelry_kind, jewelry_type, main_stone, carat, description, item_images(url, position)")
    .eq("id", id)
    .eq("category", "jewelry")
    .order("position", { referencedTable: "item_images" })
    .limit(1, { referencedTable: "item_images" })
    .maybeSingle();

  if (!item) return { title: "Jewelry not found" };

  const subtitle = jewelrySubtitle(item);
  const description = item.description
    ? excerpt(item.description)
    : `${subtitle ? `${subtitle}. ` : ""}Afghan gemstone jewelry set in silver at Carvan Rugs & Jewelry in El Cajon, CA. Call for price.`;
  const photo = item.item_images?.[0];

  return {
    title: item.title,
    description,
    alternates: { canonical: `/jewelry/${id}` },
    openGraph: {
      title: item.title,
      description,
      url: `/jewelry/${id}`,
      images: photo ? [{ url: shareImage(photo.url), width: 1200, height: 630, alt: item.title }] : undefined,
    },
  };
}

export default function JewelryItemPage({ params }: Props) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Suspense fallback={<DetailSkeleton />}>
        <JewelryDetail params={params} />
      </Suspense>
    </div>
  );
}