import type { DateRange, ImageAsset, MdxLoader } from "./types";

type ProjectUrl = "" | `https://${string}`;

export type Project = {
  slug: string;
  name: string;
  dates?: DateRange;
  hook: string;
  problem: string;
  features: readonly string[];
  howItWorks: string;
  stack: readonly string[];
  repo: ProjectUrl;
  live: ProjectUrl;
  logo?: ImageAsset;
  screenshot?: ImageAsset & { caption: string };
  writeup?: MdxLoader;
};

export const projects: readonly Project[] = [
  {
    slug: "askdocx",
    name: "AskDocx",
    hook: "Ask questions about a document and inspect the passages cited in the answer.",
    problem: "Finding a specific answer in a long document takes time, and an ungrounded summary leaves the reader without the supporting passage.",
    features: [
      "Signed upload for PDF, plain-text, and Markdown files into Supabase Storage.",
      "Per-document chat with inline [p. X] citations and clickable passage excerpts.",
      "Automatic refusal when retrieved evidence falls below the similarity threshold.",
    ],
    howItWorks: "Extracts page text via unpdf, splits it into overlapping chunks embedded with Gemini (768d pgvector), ranks passages with hybrid cosine + Postgres full-text RRF search, and streams grounded answers via the Vercel AI SDK.",
    stack: ["Next.js", "TypeScript", "Supabase", "pgvector", "Gemini", "unpdf"],
    repo: "", // TODO: add GitHub repo URL
    live: "", // TODO: add live link URL
    screenshot: {
      src: "/projects/askdocx.webp",
      width: 1280,
      height: 900,
      alt: "AskDocx shows an example document beside an answer with an evidence citation.",
      caption: "The interactive citation demo in AskDocx.",
    },
    writeup: () => import("./content/projects/askdocx.mdx"),
  },
  {
    slug: "expensewise",
    name: "ExpenseWise",
    hook: "Track income and expenses, set monthly budgets, and follow savings goals.",
    problem: "A transaction list shows what was spent, but takes extra effort to compare against monthly category budgets, savings targets, or month-over-month trends.",
    features: [
      "Income, expense, category budget, and savings goal tracking with Recharts visualizations.",
      "Base64 receipt image and PDF attachments up to 5 MB stored per expense.",
      "Rule-based monthly spending insights and Excel (.xlsx) report exports.",
    ],
    howItWorks: "JWT-authenticated Next.js Route Handlers validate payloads with Zod and persist user-scoped Mongoose models in MongoDB, powering real-time budget pacing and month-over-month insights.",
    stack: ["Next.js", "TypeScript", "MongoDB", "Mongoose", "Tailwind CSS", "Recharts"],
    repo: "", // TODO: add GitHub repo URL
    live: "", // TODO: add live link URL
    screenshot: {
      src: "/projects/expensewise.webp",
      width: 1280,
      height: 800,
      alt: "The ExpenseWise dashboard with balance, income, expenses, and savings summaries.",
      caption: "The ExpenseWise dashboard in a fresh local account.",
    },
    writeup: () => import("./content/projects/expensewise.mdx"),
  },
  {
    slug: "sai-shoes",
    name: "Sai Shoes",
    hook: "A footwear storefront demo with product discovery, simulated payments, and simulated delivery.",
    problem: "A storefront needs to carry a shopper's exact size, colour, and stock selection from browsing through checkout and post-order tracking.",
    features: [
      "Multi-facet catalogue filtering, shoe finder, side-by-side comparison, and wishlist.",
      "Persistent shopping bag, coupon pricing in integer paise, and retry-safe demo checkout.",
      "Order tracking with simulated delivery, returns, and size exchanges synced with a Staff view.",
    ],
    howItWorks: "React and React Router run against an IndexedDB store where pure modules validate SKU stock and commit order snapshots, stock updates, and bag changes atomically across tabs via BroadcastChannel.",
    stack: ["React", "React Router", "JavaScript", "Vite", "IndexedDB"],
    repo: "", // TODO: add GitHub repo URL
    live: "", // TODO: add live link URL
    screenshot: {
      src: "/projects/sai-shoes.webp",
      width: 1280,
      height: 800,
      alt: "The Sai Shoes demo shop shows footwear photos and controls for filtering the catalogue.",
      caption: "The Sai Shoes demo catalogue.",
    },
    writeup: () => import("./content/projects/sai-shoes.mdx"),
  },
];
