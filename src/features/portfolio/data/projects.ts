import type { DateRange, ImageAsset, MdxLoader } from "./types";

export type Project = {
  slug: string;
  name: string;
  dates?: DateRange;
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
    problem: "Prototype how a campus could review and prioritize student grievances in one dashboard.",
    solution: "A React and Vite frontend simulation that uses mock JSON data to model the grievance workflow.",
    contribution: "Built the dashboard and wrote the JavaScript rules that simulate complaint prioritization.",
    stack: ["React", "Vite", "JavaScript"],
    writeup: () => import("./content/projects/smart-campus-grievance-management.mdx"),
  },
  {
    slug: "sai-shoes",
    name: "Sai Shoes E-commerce Website",
    problem: "Prototype a storefront where shoppers can browse, filter, and select shoes.",
    solution: "An e-commerce frontend with product listings, filters, and a simulated shopping cart.",
    contribution: "Built the storefront and its shopping interactions with reusable React components and Tailwind CSS.",
    stack: ["React", "Tailwind CSS"],
    writeup: () => import("./content/projects/sai-shoes.mdx"),
  },
  {
    slug: "developer-portfolio",
    name: "Personal Developer Portfolio",
    problem: "Give visitors a quick way to find my work and contact details.",
    solution: "A responsive portfolio built with the Next.js App Router and Tailwind CSS.",
    contribution: "Structured the app and built reusable components for its layout and sections.",
    stack: ["Next.js", "Tailwind CSS"],
  },
];
