import type { DateRange } from "../data/types";

export function formatDate(value: string) {
  if (/^\d{4}$/.test(value)) return value;

  const date = new Date(value.length === 7 ? `${value}-01` : value);
  if (!Number.isFinite(date.getTime())) return value;

  const format = new Intl.DateTimeFormat("en-IN", {
    month: "short",
    year: "numeric",
    day: value.length === 10 ? "numeric" : undefined,
    timeZone: "UTC",
  });

  return format.format(date);
}

export function formatRange(dates?: DateRange) {
  if (!dates) return;

  const { start, end } = dates;
  return `${formatDate(start)} – ${end ? formatDate(end) : "Present"}`;
}

function monthIndex(value: string) {
  if (!/^\d{4}-(0[1-9]|1[0-2])(?:-\d{2})?$/.test(value)) return;

  const [year, month] = value.split("-").map(Number);
  return year * 12 + month - 1;
}

export function formatDuration(dates?: DateRange) {
  if (!dates) return;

  const { start, end } = dates;
  const first = monthIndex(start);
  const last = monthIndex(end ?? new Date().toISOString().slice(0, 7));
  if (first === undefined || last === undefined || last < first) return;

  const total = last - first + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  return [years && `${years} yr`, months && `${months} mo`].filter(Boolean).join(" ");
}
