import type { MetadataRoute } from "next";
import { SITE, DM_BLOG_CATEGORIES, INDUSTRIES, WORK, SERVICE_CATEGORIES, ALL_SUB_SERVICES, LOCATIONS } from "@/lib/site";
import { AUTHORS } from "@/lib/authors";
import { getAllPosts } from "@/lib/posts";
import { slugify } from "@/lib/markdown";

// Rendered per request: as ISR (revalidate = 3600) this route stayed frozen on 26 Nov 2026 and new articles never
// reached Google. Post reads are already cached for an hour (lib/posts.ts), so this costs no extra Redis calls.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = (await getAllPosts()).filter((p) => p.source !== "trend"); // trend news is noindexed
  // Static pages carry no lastModified: stamping "now" on every request tells Google nothing changed is new.
  // Home and /blog change when an article goes out, so they take the newest article's date.
  const latest = posts[0] ? new Date(posts[0].updatedAt) : undefined;
  return [
    { url: SITE.url, lastModified: latest, changeFrequency: "daily", priority: 1 },
    { url: `${SITE.url}/services`, changeFrequency: "weekly", priority: 0.9 },
    ...SERVICE_CATEGORIES.map((c) => ({ url: `${SITE.url}/services/${c.slug}`, changeFrequency: "weekly" as const, priority: 0.9 })),
    ...ALL_SUB_SERVICES.map((x) => ({ url: `${SITE.url}/services/${x.category.slug}/${x.service.slug}`, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...LOCATIONS.map((l) => ({ url: `${SITE.url}/locations/${l.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${SITE.url}/pricing`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/case-studies`, changeFrequency: "monthly", priority: 0.8 },
    ...WORK.map((w) => ({ url: `${SITE.url}/case-studies/${w.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    { url: `${SITE.url}/industries`, changeFrequency: "monthly", priority: 0.8 },
    ...INDUSTRIES.map((i) => ({ url: `${SITE.url}/industries/${i.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${SITE.url}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE.url}/contact`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/blog`, lastModified: latest, changeFrequency: "daily", priority: 0.9 },
    ...DM_BLOG_CATEGORIES.map((c) => ({ url: `${SITE.url}/blog/category/${slugify(c)}`, changeFrequency: "daily" as const, priority: 0.6 })),
    ...AUTHORS.map((a) => ({ url: `${SITE.url}/authors/${a.slug}`, changeFrequency: "weekly" as const, priority: 0.5 })),
    ...posts.map((p) => ({ url: `${SITE.url}/blog/${p.slug}`, lastModified: new Date(p.updatedAt), changeFrequency: "weekly" as const, priority: 0.7 })),
    { url: `${SITE.url}/privacy-policy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE.url}/terms`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
