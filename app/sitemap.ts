import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { hospitals, meta, regions } from "@/lib/data";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  const lastModified = new Date(`${meta.sourceDate}T09:00:00+09:00`);

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified, changeFrequency: "daily", priority: 1 },
    { url: `${base}/guide`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/about`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];

  const regionPages: MetadataRoute.Sitemap = regions.map((r) => ({
    url: `${base}/region/${r.slug}`,
    lastModified,
    changeFrequency: "daily",
    priority: 0.9,
  }));

  const sigunguPages: MetadataRoute.Sitemap = regions.flatMap((r) =>
    r.sigungu.map((sg) => ({
      url: `${base}/region/${r.slug}/${sg.slug}`,
      lastModified,
      changeFrequency: "daily" as const,
      priority: 0.8,
    }))
  );

  const hospitalPages: MetadataRoute.Sitemap = hospitals.map((h) => ({
    url: `${base}/hospital/${h.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticPages, ...regionPages, ...sigunguPages, ...hospitalPages];
}
