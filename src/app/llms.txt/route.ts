import { socialLinks } from "@/features/portfolio/data/links";
import { profile } from "@/features/portfolio/data/profile";
import { projects } from "@/features/portfolio/data/projects";
import { absoluteUrl, site } from "@/features/portfolio/lib/site";

export const dynamic = "force-static";

export function GET() {
  const content = [
    `# ${profile.name}`,
    "",
    `> ${site.description}`,
    "",
    ...profile.about.flatMap((paragraph) => [paragraph, ""]),
    "## Portfolio",
    "",
    `- [Home](${absoluteUrl("/")})`,
    `- [Resume](${absoluteUrl("/resume")})`,
    `- [Contact](${absoluteUrl("/#contact")})`,
    ...socialLinks.map(({ name, href }) => `- [${name}](${href})`),
    ...projects.filter(({ writeup }) => writeup).map(({ slug, name }) => `- [${name}](${absoluteUrl(`/projects/${slug}`)})`),
    "",
  ];

  return new Response(content.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
