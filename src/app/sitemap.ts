import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
export const dynamic = "force-static";
const SITE = "https://institut-fl.ru";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "men", "women", "archive", "about", "info", "contacts"];
  return [
    ...pages.map((p) => ({ url: `${SITE}/${p}${p ? "/" : ""}`, changeFrequency: "weekly" as const, priority: p ? 0.7 : 1 })),
    ...PRODUCTS.map((p) => ({ url: `${SITE}/item/${p.slug}/`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
