import type { MdxLoader } from "./types";

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  content: MdxLoader;
};

export const posts: readonly Post[] = [
  {
    slug: "hairline-grid-architecture",
    title: "Designing a 48rem Hairline Grid in Tailwind v4",
    description: "How overhanging 1px rules, corner junction markers, and airy border tokens create architectural rhythm without visual noise.",
    date: "2026-12-10",
    content: () => import("./content/posts/hairline-grid-architecture.mdx"),
  },
  {
    slug: "tactile-motion-web-audio",
    title: "Tactile Micro-Interactions with Motion and Web Audio",
    description: "Building accessible spring accordions and zero-asset mechanical ticks that respect prefers-reduced-motion.",
    date: "2026-12-18",
    content: () => import("./content/posts/tactile-motion-web-audio.mdx"),
  },
];
