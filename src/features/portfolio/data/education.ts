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
  },
  {
    degree: "12th - Pratibha Niketan Junior College",
    college: "State Board",
  },
  {
    degree: "10th - Rishi Vidya Educational School",
    college: "CBSE",
  },
];
