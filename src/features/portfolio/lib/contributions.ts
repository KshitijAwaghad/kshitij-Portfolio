import "server-only";

import { unstable_cache } from "next/cache";

type ContributionDay = {
  date: string;
  contributionCount: number;
  weekday: number;
  contributionLevel: "NONE" | "FIRST_QUARTILE" | "SECOND_QUARTILE" | "THIRD_QUARTILE" | "FOURTH_QUARTILE";
};

export type Calendar = {
  totalContributions: number;
  weeks: { contributionDays: ContributionDay[] }[];
};

const query = `query ContributionCalendar($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount weekday contributionLevel } }
      }
    }
  }
}`;

const fetchContributions = unstable_cache(async (login: string) => {
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables: { login } }),
    signal: AbortSignal.timeout(3500),
  });

  if (!response.ok) throw new Error("GitHub contributions request failed.");

  const result = await response.json() as {
    data?: { user?: { contributionsCollection?: { contributionCalendar?: Calendar } } };
    errors?: unknown[];
  };
  const calendar = result.data?.user?.contributionsCollection?.contributionCalendar;
  if (result.errors?.length || !Array.isArray(calendar?.weeks) || !calendar.weeks.length) {
    throw new Error("GitHub contribution calendar unavailable.");
  }

  return calendar;
}, ["portfolio-github-contributions"], { revalidate: 86400 });

export async function getContributions(login: string): Promise<Calendar | null> {
  if (!process.env.GITHUB_TOKEN) return null;

  try {
    return await fetchContributions(login);
  } catch {
    return null;
  }
}
