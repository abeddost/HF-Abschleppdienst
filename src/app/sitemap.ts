import type { MetadataRoute } from "next";
import { cities } from "@/content/cities";
import { guides } from "@/content/guides";
import { abs } from "@/lib/seo";

// The legal pages are left out on purpose: they are marked noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  const latest = [...cities.map((c) => c.updated), ...guides.map((g) => g.updated)].sort().at(-1);
  return [
    { url: abs("/"), lastModified: latest, changeFrequency: "monthly", priority: 1 },
    ...cities.map((c) => ({
      url: abs(`/abschleppdienst/${c.slug}`),
      lastModified: c.updated,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: abs("/ratgeber"), lastModified: latest, changeFrequency: "monthly", priority: 0.6 },
    ...guides.map((g) => ({
      url: abs(`/ratgeber/${g.slug}`),
      lastModified: g.updated,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
