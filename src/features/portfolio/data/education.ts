import type { DateRange } from "./types";

export type Education = {
  degree: string;
  college: string;
  dates?: DateRange;
};

export const education: readonly Education[] = [
  {
    degree: "B.E. in Electronics and Computer Engineering",
    college: "Zeal College of Engineering and Research, Pune",
  },
  {
    degree: "Web Development and Data Structures and Algorithms Courses",
    college: "Apna College",
  },
];
