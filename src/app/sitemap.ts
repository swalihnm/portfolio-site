import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/content";
import { absoluteUrl, NAV } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...NAV.map((n) => n.href), "/qr"].map((p) => ({ url: absoluteUrl(p), changeFrequency: "monthly" as const, priority: p === "/" ? 1 : 0.7 }));
  const projects = getProjects().map((p) => ({ url: absoluteUrl(`/projects/${p.slug}`), changeFrequency: "monthly" as const, priority: 0.6 }));
  return [...pages, ...projects];
}
