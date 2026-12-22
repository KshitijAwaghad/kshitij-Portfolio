"use client";

import { useRef, useState } from "react";

import type { Calendar } from "@/features/portfolio/lib/contributions";

const shades = {
  NONE: "bg-muted",
  FIRST_QUARTILE: "bg-emerald-200 dark:bg-emerald-950",
  SECOND_QUARTILE: "bg-emerald-400 dark:bg-emerald-800",
  THIRD_QUARTILE: "bg-emerald-500 dark:bg-emerald-600",
  FOURTH_QUARTILE: "bg-emerald-600 dark:bg-emerald-400",
} as const;

type HoveredDay = {
  date: string;
  count: number;
  x: number;
  y: number;
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function formatTooltipDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  return Number.isNaN(parsed.getTime()) ? isoDate : dateFormatter.format(parsed);
}

export function ContributionGraph({ calendar }: { calendar: Calendar }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<HoveredDay | null>(null);

  function showTooltip(target: HTMLElement, date: string, count: number) {
    if (!containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    const cellRect = target.getBoundingClientRect();
    setHovered({
      date,
      count,
      x: cellRect.left - containerRect.left + cellRect.width / 2,
      y: cellRect.top - containerRect.top,
    });
  }

  return (
    <div ref={containerRef} className="relative" onMouseLeave={() => setHovered(null)}>
      <div
        role="img"
        aria-label={`${calendar.totalContributions.toLocaleString("en-IN")} GitHub contributions over the past year`}
        className="grid aspect-[53/7] grid-rows-7 gap-[2px] sm:gap-1"
        style={{ gridTemplateColumns: `repeat(${calendar.weeks.length}, minmax(0, 1fr))` }}
      >
        {calendar.weeks.flatMap((week, index) =>
          week.contributionDays.map((day) => (
            <span
              key={day.date}
              tabIndex={0}
              aria-label={`${day.contributionCount} contributions on ${formatTooltipDate(day.date)}`}
              onMouseEnter={(e) => showTooltip(e.currentTarget, day.date, day.contributionCount)}
              onFocus={(e) => showTooltip(e.currentTarget, day.date, day.contributionCount)}
              onBlur={() => setHovered(null)}
              className={`${shades[day.contributionLevel]} rounded-[1px] transition-opacity hover:opacity-80 focus-visible:outline-1 focus-visible:outline-offset-1 focus-visible:outline-ring`}
              style={{ gridColumn: index + 1, gridRow: day.weekday + 1 }}
            />
          )),
        )}
      </div>

      {hovered && (
        <div
          role="tooltip"
          style={{
            left: `clamp(5.5rem, ${hovered.x}px, calc(100% - 5.5rem))`,
            top: `${hovered.y}px`,
          }}
          className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-[calc(100%+6px)] border border-input bg-background px-2 py-1 font-mono text-[11px] whitespace-nowrap text-foreground shadow-sm"
        >
          <span className="font-semibold">
            {hovered.count === 0 ? "No" : hovered.count} {hovered.count === 1 ? "contribution" : "contributions"}
          </span>{" "}
          <span className="text-muted-foreground">on {formatTooltipDate(hovered.date)}</span>
        </div>
      )}
    </div>
  );
}

export function ContributionLegend() {
  const levels = [
    shades.NONE,
    shades.FIRST_QUARTILE,
    shades.SECOND_QUARTILE,
    shades.THIRD_QUARTILE,
    shades.FOURTH_QUARTILE,
  ];

  return (
    <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground" aria-hidden="true">
      <span>Less</span>
      <div className="flex items-center gap-1">
        {levels.map((cls, i) => (
          <span key={i} className={`size-2.5 rounded-[1px] border border-border/50 ${cls}`} />
        ))}
      </div>
      <span>More</span>
    </div>
  );
}
