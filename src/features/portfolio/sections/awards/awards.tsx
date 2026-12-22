import { Trophy } from "lucide-react";

import { IconSquare } from "@/components/layout/icon-square";
import { Panel } from "@/components/layout/panel";
import { awards } from "@/features/portfolio/data/awards";
import { formatDate } from "@/features/portfolio/lib/dates";

export function Awards() {
  return (
    <Panel id="awards" title="Hackathons and awards">
      <ul className="divide-y divide-border">
        {awards.map(({ event, date, result }) => (
          <li key={`${event}-${date}`} className="panel-padding flex gap-3 py-3 text-sm">
            <IconSquare><Trophy className="size-4" strokeWidth={1.5} /></IconSquare>
            <div className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <div><p className="font-medium">{event}</p><p className="text-muted-foreground">{result}</p></div>
              <time dateTime={date} className="font-mono text-xs text-muted-foreground">{formatDate(date)}</time>
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
