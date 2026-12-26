import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/features/portfolio/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/") },
    { url: absoluteUrl("/resume") },
  ];
}
