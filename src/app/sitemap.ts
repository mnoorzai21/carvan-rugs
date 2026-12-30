import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { SITE_URL } from "@/lib/site";
import { createPublicClient } from "@/lib/supabase/public";

const PAGES = ["", "/rugs", "/jewelry", "/services", "/about", "/visit", "/sold"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Build the sitemap on each request, so new rugs appear right away
  await connection();

  const pages: MetadataRoute.Sitemap = PAGES.map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));

  const supabase = createPublicClient();
  const { data } = await supabase
    .from("items")
    .select("id, category, updated_at")
    .in("status", ["for_sale", "on_hold"])
    .order("updated_at", { ascending: false })
    .limit(1000);

  const items: MetadataRoute.Sitemap = (data ?? []).map((item) => ({
    url: `${SITE_URL}/${item.category === "rug" ? "rugs" : "jewelry"}/${item.id}`,
    lastModified: item.updated_at,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...pages, ...items];
}