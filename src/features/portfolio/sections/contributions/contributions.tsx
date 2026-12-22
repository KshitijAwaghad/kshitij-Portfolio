import { Panel } from "@/components/layout/panel";
import { githubUrl, links } from "@/features/portfolio/data/links";
import { getContributions } from "@/features/portfolio/lib/contributions";

const shades = {
  NONE: "bg-muted",
  FIRST_QUARTILE: "bg-zinc-300 dark:bg-zinc-700",
  SECOND_QUARTILE: "bg-zinc-400 dark:bg-zinc-500",
  THIRD_QUARTILE: "bg-zinc-600 dark:bg-zinc-400",
  FOURTH_QUARTILE: "bg-zinc-800 dark:bg-zinc-200",
};

export async function Contributions() {
  if (!links.githubUsername || !githubUrl) return null;

  const calendar = await getContributions(links.githubUsername);

  return (
    <Panel id="contributions" title="GitHub contributions">
      <div className="panel-padding space-y-3 py-4">
        {calendar && (
          <div
            role="img"
            aria-label={`${calendar.totalContributions.toLocaleString("en-IN")} GitHub contributions over the past year`}
            className="grid aspect-[53/7] grid-rows-7 gap-[2px] sm:gap-1"
            style={{ gridTemplateColumns: `repeat(${calendar.weeks.length}, minmax(0, 1fr))` }}
          >
            {calendar.weeks.flatMap((week, index) => week.contributionDays.map((day) => (
              <span
                key={day.date}
                title={`${day.date} · ${day.contributionCount} contributions`}
                className={shades[day.contributionLevel]}
                style={{ gridColumn: index + 1, gridRow: day.weekday + 1 }}
              />
            )))}
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>{calendar ? `${calendar.totalContributions.toLocaleString("en-IN")} contributions in the past year` : "Contribution data is temporarily unavailable."}</p>
          <a href={githubUrl} className="underline decoration-border underline-offset-4 hover:decoration-current">View GitHub profile</a>
        </div>
      </div>
    </Panel>
  );
}
