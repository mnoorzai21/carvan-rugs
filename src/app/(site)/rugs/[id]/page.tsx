import type { Metadata } from "next";
import { Suspense } from "react";
import { excerpt, shareImage, UUID_RE } from "@/lib/seo";
import { createPublicClient } from "@/lib/supabase/public";
import RugDetail from "./RugDetail";
import DetailSkeleton from "@/components/site/DetailSkeleton";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  if (!UUID_RE.test(id)) return { title: "Rug not found" };

  const supabase = createPublicClient();
  const { data: rug } = await supabase
    .from("items")
    .select("title, size_label, rug_style, description, item_images(url, position)")
    .eq("id", id)
    .eq("category", "rug")
    .order("position", { referencedTable: "item_images" })
    .limit(1, { referencedTable: "item_images" })
    .maybeSingle();

  if (!rug) return { title: "Rug not found" };

  const title = rug.size_label ? `${rug.title}, ${rug.size_label}` : rug.title;
  const kind = ["Hand-knotted Afghan", rug.rug_style, "rug"].filter(Boolean).join(" ");
  const description = rug.description
    ? excerpt(rug.description)
    : `${kind}${rug.size_label ? `, ${rug.size_label}` : ""}. See it at Carvan Rugs & Jewelry in El Cajon, CA.`;
  const photo = rug.item_images?.[0];

  return {
    title,
    description,
    alternates: { canonical: `/rugs/${id}` },
    openGraph: {
      title,
      description,
      url: `/rugs/${id}`,
      images: photo ? [{ url: shareImage(photo.url), width: 1200, height: 630, alt: rug.title }] : undefined,
    },
  };
}

export default function RugItemPage({ params }: Props) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Suspense fallback={<DetailSkeleton />}>
        <RugDetail params={params} />
      </Suspense>
    </div>
  );
}