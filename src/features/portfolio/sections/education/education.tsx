import { GraduationCap } from "lucide-react";

import { HoverList, HoverRow } from "@/components/layout/hover-list";
import { IconSquare } from "@/components/layout/icon-square";
import { Panel } from "@/components/layout/panel";
import { education } from "@/features/portfolio/data/education";
import { formatRange } from "@/features/portfolio/lib/dates";

export function Education() {
  return (
    <Panel id="education" title="Education">
      <HoverList className="divide-y divide-border">
        {education.map(({ degree, college, dates }) => {
          const id = `${degree}-${college}-${dates?.start ?? ""}`;
          return (
            <HoverRow key={id} id={id} className="group/tile">
              <div className="panel-padding flex gap-3 py-3 text-sm">
                <IconSquare><GraduationCap className="size-4" strokeWidth={1.5} /></IconSquare>
                <div className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <div><p className="font-medium">{degree}</p><p className="text-muted-foreground">{college}</p></div>
                  {dates && <p className="font-mono text-xs text-muted-foreground">{formatRange(dates)}</p>}
                </div>
              </div>
            </HoverRow>
          );
        })}
      </HoverList>
    </Panel>
  );
}
