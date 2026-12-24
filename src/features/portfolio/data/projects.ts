import type { DateRange, ImageAsset, MdxLoader } from "./types";

export type Project = {
  slug: string;
  name: string;
  dates?: DateRange;
  hook: string;
  problem: string;
  solution: string;
  contribution: string;
  stack: readonly string[];
  live?: `https://${string}`;
  repo?: `https://${string}`;
  logo?: ImageAsset;
  screenshot?: ImageAsset;
  writeup?: MdxLoader;
};

export const projects: readonly Project[] = [
  {
    slug: "smart-campus-grievance-management",
    name: "Smart Campus Grievance Management System",
    dates: { start: "2025-01", end: "2025-03" },
    hook: "Triage student complaints faster with rule-based severity scoring and SLA tracking.",
    problem: "Campus administrators lose track of urgent student issues when requests arrive across scattered emails and forms.",
    solution: "A React and Vite triage dashboard that categorizes incoming grievances, surfaces high-urgency tickets first, and tracks resolution status.",
    contribution: "Designed the triage workflow, built the filterable dashboard UI, and implemented the deterministic priority-scoring engine.",
    stack: ["React", "Vite", "JavaScript", "Tailwind CSS"],
    repo: "https://github.com/KshitijAwaghad/smart-campus-grievance-management",
    logo: {
      src: "/projects/grievance-logo.svg",
      width: 40,
      height: 40,
      alt: "Smart Campus Grievance Management System icon",
    },
    screenshot: {
      src: "/projects/grievance-preview.svg",
      width: 720,
      height: 405,
      alt: "Smart Campus Grievance Management dashboard preview showing KPI strip and priority triage table",
    },
    writeup: () => import("./content/projects/smart-campus-grievance-management.mdx"),
  },
  {
    slug: "sai-shoes",
    name: "Sai Shoes E-commerce Storefront",
    dates: { start: "2024-09" },
    hook: "Fast, filter-first footwear storefront engineered for instant size & category discovery.",
    problem: "Local footwear catalogs often bury size availability and pricing behind slow, multi-page navigation.",
    solution: "A responsive React storefront with instant multi-facet filtering, size-variant selection, and a persistent slide-over cart.",
    contribution: "Architected the reusable product card, filter sidebar, and cart state primitives using React and Tailwind CSS.",
    stack: ["React", "Tailwind CSS", "JavaScript"],
    repo: "https://github.com/KshitijAwaghad/Sai-Shoes",
    logo: {
      src: "/projects/sai-shoes-logo.svg",
      width: 40,
      height: 40,
      alt: "Sai Shoes E-commerce Storefront icon",
    },
    screenshot: {
      src: "/projects/sai-shoes-preview.svg",
      width: 720,
      height: 405,
      alt: "Sai Shoes storefront preview showing filter sidebar and responsive product grid",
    },
    writeup: () => import("./content/projects/sai-shoes.mdx"),
  },
  {
    slug: "developer-portfolio",
    name: "Personal Developer Portfolio",
    dates: { start: "2025-11" },
    hook: "A 48rem hairline-grid portfolio with command palette, Web Audio micro-ticks, and MDX notes.",
    problem: "Developer portfolios often trade away keyboard ergonomics, accessibility, or load speed for heavy visual effects.",
    solution: "A Server-Component-first Next.js 16 + Tailwind v4 portfolio with overhanging section rules, ⌘K command menu, and reduced-motion-aware spring physics.",
    contribution: "Designed the layout system, built the interactive hero, custom contribution graph tooltips, and Web Audio micro-sound engine.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion", "MDX"],
    live: "https://k5hitij.vercel.app",
    repo: "https://github.com/KshitijAwaghad/k5hitij-Portfolio",
    logo: {
      src: "/projects/portfolio-logo.svg",
      width: 40,
      height: 40,
      alt: "Personal Developer Portfolio icon",
    },
    screenshot: {
      src: "/projects/portfolio-preview.svg",
      width: 720,
      height: 405,
      alt: "Personal Developer Portfolio preview showing 48rem frame, hero banner, and contribution graph",
    },
  },
];
