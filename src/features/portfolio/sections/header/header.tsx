import Image from "next/image";
import Link from "next/link";

import { Frame } from "@/components/layout/frame";
import { Button } from "@/components/ui/button";
import { CommandTrigger } from "@/features/portfolio/command-menu/command-trigger";
import { encodedEmail, githubUrl, links, socialLinks } from "@/features/portfolio/data/links";
import { profile } from "@/features/portfolio/data/profile";
import { sectionLinks } from "@/features/portfolio/lib/navigation";

import { SoundToggle } from "./sound-toggle";
import { ThemeToggle } from "./theme-toggle";

const primaryLinks = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

const commandLinks = [
  ...socialLinks.map(({ name, href }) => ({ label: name, href })),
  ...(links.website ? [{ label: "Website", href: links.website }] : []),
  ...(links.booking ? [{ label: "Book a call", href: links.booking }] : []),
  ...(links.resume ? [{ label: "Resume", href: links.resume }] : []),
  { label: "llms.txt", href: "/llms.txt" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-20 bg-background">
      <Frame className="section-rule panel-padding flex min-h-(--header-height) items-center gap-2 max-sm:px-2 sm:gap-4">
        <Link
          href="/#top"
          aria-label={`${profile.monogram} · ${profile.name}, home`}
          className="grid size-9 shrink-0 place-items-center bg-foreground font-mono text-sm font-semibold text-background"
        >
          {profile.monogram}
        </Link>
        <nav aria-label="Sections" className="flex min-w-0 items-center sm:gap-2">
          {primaryLinks.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="flex min-h-9 items-center px-1.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground sm:px-2 sm:text-sm"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
          <CommandTrigger sections={sectionLinks} links={commandLinks} email={encodedEmail} />
          {githubUrl && (
            <Button asChild variant="outline" size="icon" className="group/gh max-[359px]:hidden">
              <a href={githubUrl} aria-label="GitHub">
                <Image src="/socials/github-light.svg" alt="" width={16} height={16} className="size-4 object-contain transition-transform duration-200 group-hover/gh:scale-110 motion-reduce:group-hover/gh:scale-100 dark:hidden" />
                <Image src="/socials/github-dark.svg" alt="" width={16} height={16} className="hidden size-4 object-contain transition-transform duration-200 group-hover/gh:scale-110 motion-reduce:group-hover/gh:scale-100 dark:block" />
              </a>
            </Button>
          )}
          <SoundToggle />
          <ThemeToggle />
        </div>
      </Frame>
    </header>
  );
}
