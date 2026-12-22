import { ArrowUpRight } from "lucide-react";

import { IconSquare } from "@/components/layout/icon-square";
import { Panel } from "@/components/layout/panel";
import { socialLinks } from "@/features/portfolio/data/links";

export function Socials() {
  return (
    <Panel id="socials" title="Social links" hideTitle>
      <ul className="grid grid-cols-2 gap-px bg-border sm:grid-cols-3">
        {socialLinks.map(({ name, href, initials }) => (
          <li key={name} className="min-w-0 bg-(--surface)">
            <a href={href} className="panel-padding flex min-h-14 items-center gap-2 py-2 text-sm hover:bg-muted focus-visible:-outline-offset-2">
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
