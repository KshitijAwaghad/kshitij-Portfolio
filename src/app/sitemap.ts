import type { MetadataRoute } from "next";

import { projects } from "@/features/portfolio/data/projects";
import { absoluteUrl } from "@/features/portfolio/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/") },
    { url: absoluteUrl("/resume") },
    ...projects.filter(({ writeup }) => writeup).map(({ slug }) => ({ url: absoluteUrl(`/projects/${slug}`) })),
  ];
}
