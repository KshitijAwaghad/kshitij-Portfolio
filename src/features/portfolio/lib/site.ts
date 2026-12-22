import "server-only";

import { links } from "../data/links";
import { profile } from "../data/profile";

const vercelHostname = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

export const site = {
  title: `${profile.name} | ${profile.role}`,
  description: `${profile.role} in ${profile.city}. ${profile.contactMessage}`,
  url: new URL(links.website ?? process.env.NEXT_PUBLIC_SITE_URL ?? (
    vercelHostname
      ? `https://${vercelHostname}`
      : "http://localhost:3000"
  )),
};

export function absoluteUrl(path: string) {
  return new URL(path, site.url).href;
}
