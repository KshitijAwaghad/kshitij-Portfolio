import type { MetadataRoute } from "next";

import { profile } from "@/features/portfolio/data/profile";
import { site } from "@/features/portfolio/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: profile.name,
    short_name: profile.monogram,
    description: site.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#fafafa",
    theme_color: "#18181b",
    icons: [
      { src: "/pwa-icon/192", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/pwa-icon/512", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/pwa-icon/512", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
