import type { MetadataRoute } from "next";
import { SITE, BLOG_CATEGORIES, INDUSTRIES, WORK, SERVICE_CATEGORIES, ALL_SUB_SERVICES, LOCATIONS } from "@/lib/site";
import { AUTHORS } from "@/lib/authors";
import { getAllPosts } from "@/lib/posts";
import { slugify } from "@/lib/markdown";

// Rendered per request: as ISR (revalidate = 3600) this route stayed frozen on 26 Nov 2026 and new articles never
// reached Google. Post reads are already cached for an hour (lib/posts.ts), so this costs no extra Redis calls.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const posts = (await getAllPosts()).filter((p) => p.source !== "trend"); // trend news is noindexed
  return [
    { url: SITE.url, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${SITE.url}/services`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    ...SERVICE_CATEGORIES.map((c) => ({ url: `${SITE.url}/services/${c.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.9 })),
    ...ALL_SUB_SERVICES.map((x) => ({ url: `${SITE.url}/services/${x.category.slug}/${x.service.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...LOCATIONS.map((l) => ({ url: `${SITE.url}/locations/${l.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${SITE.url}/pricing`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/case-studies`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...WORK.map((w) => ({ url: `${SITE.url}/case-studies/${w.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
    { url: `${SITE.url}/industries`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...INDUSTRIES.map((i) => ({ url: `${SITE.url}/industries/${i.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${SITE.url}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE.url}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/blog`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    ...BLOG_CATEGORIES.map((c) => ({ url: `${SITE.url}/blog/category/${slugify(c)}`, lastModified: now, changeFrequency: "daily" as const, priority: 0.6 })),
    ...AUTHORS.map((a) => ({ url: `${SITE.url}/authors/${a.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.5 })),
    ...posts.map((p) => ({ url: `${SITE.url}/blog/${p.slug}`, lastModified: new Date(p.updatedAt), changeFrequency: "weekly" as const, priority: p.source === "trend" ? 0.8 : 0.7 })),
    { url: `${SITE.url}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE.url}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}
