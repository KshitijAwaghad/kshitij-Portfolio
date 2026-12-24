import type { DateRange } from "./types";

export type Education = {
  degree: string;
  college: string;
  dates?: DateRange;
};

export const education: readonly Education[] = [
  {
    degree: "B.E. - Electronics and Computer Engineering",
    college: "Pune University",
    dates: { start: "2023-06" },
  },
  {
    degree: "12th - Pratibha Niketan Junior College",
    college: "State Board",
    dates: { start: "2021-06", end: "2022-03" },
  },
  {
    degree: "10th - Rishi Vidya Educational School",
    college: "CBSE",
    dates: { start: "2019-06", end: "2020-03" },
  },
];
