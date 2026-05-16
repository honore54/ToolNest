import { MetadataRoute } from "next";
import { tools } from "@/lib/tools";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://toolnest.app";
  const toolPages = tools.map((t) => ({ url: `${base}/tools/${t.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 }));
  return [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/privacy`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.3 },
    ...toolPages,
  ];
}
