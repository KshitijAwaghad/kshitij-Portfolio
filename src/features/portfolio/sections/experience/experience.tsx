import { BriefcaseBusiness } from "lucide-react";

import { CollapsibleRow } from "@/components/layout/collapsible-row";
import { HoverList, HoverRow } from "@/components/layout/hover-list";
import { IconSquare } from "@/components/layout/icon-square";
import { Panel } from "@/components/layout/panel";
import { Tags } from "@/components/layout/tags";
import { experience } from "@/features/portfolio/data/experience";
import { formatDuration, formatRange } from "@/features/portfolio/lib/dates";

export function Experience() {
  return (
    <Panel id="experience" title="Experience">
      <HoverList as="ol" className="divide-y divide-border">
        {experience.map(({ id, company, role, dates, results, tags }) => (
          <HoverRow key={id} id={id}>
            <CollapsibleRow
              title={`${role} · ${company}`}
              meta={[formatRange(dates), formatDuration(dates)].filter(Boolean).join(" · ")}
              icon={<IconSquare><BriefcaseBusiness className="size-4" strokeWidth={1.5} /></IconSquare>}
            >
              <ul className="list-disc space-y-1 pl-5">
                {results.map((result) => <li key={result}>{result}</li>)}
              </ul>
              <Tags items={tags} />
            </CollapsibleRow>
          </HoverRow>
        ))}
      </HoverList>
    </Panel>
  );
}
