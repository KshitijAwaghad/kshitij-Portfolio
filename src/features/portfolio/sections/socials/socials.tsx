import { ArrowUpRight } from "lucide-react";

import { IconSquare } from "@/components/layout/icon-square";
import { Panel } from "@/components/layout/panel";
import { socialLinks } from "@/features/portfolio/data/links";

const gridColumns: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-3",
  4: "grid-cols-2 sm:grid-cols-4",
};

export function Socials() {
  const colsClass = gridColumns[socialLinks.length] ?? "grid-cols-1 sm:grid-cols-3";

  return (
    <Panel id="socials" title="Social links" hideTitle>
      <ul className={`grid gap-px bg-border ${colsClass}`}>
        {socialLinks.map(({ name, href, initials }) => (
          <li key={name} className="min-w-0 bg-(--surface)">
            <a href={href} className="panel-padding flex min-h-14 items-center gap-2 py-2 text-sm transition-colors hover:bg-muted focus-visible:-outline-offset-2">
              <IconSquare className="font-mono text-xs font-semibold">{initials}</IconSquare>
              {name}
              <ArrowUpRight aria-hidden="true" className="ml-auto size-3.5 shrink-0 text-muted-foreground" />
            </a>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
