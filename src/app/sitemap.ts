import type { MetadataRoute } from "next";

import { posts } from "@/features/portfolio/data/posts";
import { projects } from "@/features/portfolio/data/projects";
import { absoluteUrl } from "@/features/portfolio/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/") },
    ...(posts.length ? [{ url: absoluteUrl("/blog") }] : []),
    ...posts.map(({ slug }) => ({ url: absoluteUrl(`/blog/${slug}`) })),
    ...projects.filter(({ writeup }) => writeup).map(({ slug }) => ({ url: absoluteUrl(`/projects/${slug}`) })),
  ];
}
