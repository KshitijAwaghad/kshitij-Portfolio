import "server-only";

type PortfolioLinks = {
  githubUsername?: string;
  linkedin?: `https://${string}`;
  x?: `https://${string}`;
  email?: string;
  booking?: `https://${string}`;
  resume?: `/${string}` | `https://${string}`;
  website?: `https://${string}`;
};

export const links: PortfolioLinks = {
  githubUsername: "KshitijAwaghad",
  linkedin: "https://www.linkedin.com/in/kshitijawaghad",
  email: "kshitijawaghad255@gmail.com",
  resume: "/resume",
};

export const githubUrl = links.githubUsername && `https://github.com/${encodeURIComponent(links.githubUsername)}`;

export const socialLinks = [
  { name: "GitHub", href: githubUrl, initials: "GH" },
  { name: "LinkedIn", href: links.linkedin, initials: "in" },
  { name: "X", href: links.x, initials: "X" },
].filter((link): link is { name: string; href: string; initials: string } => Boolean(link.href));

export const encodedEmail = links.email && Buffer.from(links.email, "utf8").toString("base64");
