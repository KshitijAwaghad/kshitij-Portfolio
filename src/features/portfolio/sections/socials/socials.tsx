import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

import { IconSquare } from "@/components/layout/icon-square";
import { Panel } from "@/components/layout/panel";
import { socialLinks } from "@/features/portfolio/data/links";

const gridColumns: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-3",
  4: "grid-cols-2 sm:grid-cols-4",
};

const socialLogos: Record<string, { light: string; dark: string }> = {
  GitHub: { light: "/socials/github-light.svg", dark: "/socials/github-dark.svg" },
  LinkedIn: { light: "/socials/linkedin-light.svg", dark: "/socials/linkedin-dark.svg" },
};

export function Socials() {
  const colsClass = gridColumns[socialLinks.length] ?? "grid-cols-1 sm:grid-cols-3";

  return (
    <Panel id="socials" title="Social links" hideTitle>
      <ul className={`grid gap-px bg-border ${colsClass}`}>
        {socialLinks.map(({ name, href, initials }) => {
          const logo = socialLogos[name];
          return (
            <li key={name} className="min-w-0 bg-(--surface)">
              <a href={href} className="group/tile panel-padding flex min-h-14 items-center gap-2.5 py-2 text-sm transition-colors duration-200 hover:bg-muted/35 focus-visible:-outline-offset-2">
                <IconSquare className="font-mono text-xs font-semibold">
                  {logo ? (
                    <>
                      <Image src={logo.light} alt="" width={16} height={16} className="size-4 object-contain transition-transform duration-200 group-hover/tile:scale-110 motion-reduce:group-hover/tile:scale-100 dark:hidden" />
                      <Image src={logo.dark} alt="" width={16} height={16} className="hidden size-4 object-contain transition-transform duration-200 group-hover/tile:scale-110 motion-reduce:group-hover/tile:scale-100 dark:block" />
                    </>
                  ) : (
                    initials
                  )}
                </IconSquare>
                {name}
                <ArrowUpRight aria-hidden="true" className="ml-auto size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover/tile:translate-x-0.5 group-hover/tile:-translate-y-0.5 motion-reduce:transform-none" />
              </a>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}
