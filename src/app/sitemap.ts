import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, priority: 1 },
    ...projects.map((p) => ({ url: `${site.url}/work/${p.slug}`, priority: p.featured ? 0.8 : 0.6 })),
  ];
}
