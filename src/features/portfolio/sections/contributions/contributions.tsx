import { Panel } from "@/components/layout/panel";
import { githubUrl, links } from "@/features/portfolio/data/links";
import { getContributions } from "@/features/portfolio/lib/contributions";

import { ContributionGraph, ContributionLegend } from "./contribution-graph";

export async function Contributions() {
  if (!links.githubUsername || !githubUrl) return null;

  const calendar = await getContributions(links.githubUsername);

  return (
    <Panel id="contributions" title="GitHub contributions">
      <div className="panel-padding space-y-3 py-4">
        {calendar && <ContributionGraph calendar={calendar} />}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>{calendar ? `${calendar.totalContributions.toLocaleString("en-IN")} contributions in the past year` : "Contribution data is temporarily unavailable."}</p>
          <div className="flex items-center gap-4">
            {calendar && <ContributionLegend />}
            <a href={githubUrl} className="underline decoration-border underline-offset-4 hover:decoration-current">View GitHub profile</a>
          </div>
        </div>
      </div>
    </Panel>
  );
}
