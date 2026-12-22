import type { DateRange } from "./types";

export type Experience = {
  id: string;
  company: string;
  role: string;
  dates?: DateRange;
  results: readonly string[];
  tags: readonly string[];
};

export const experience: readonly Experience[] = [
  {
    id: "techsonix-mern-internship",
    company: "Techsonix Solutions",
    role: "MERN Stack Developer Intern",
    results: [
      "Developed full-stack modules with MongoDB, Express.js, React, and Node.js.",
      "Built responsive React and Tailwind CSS components and reorganized frontend code into modules.",
      "Integrated REST APIs for CRUD operations and collaborated through Git-based workflows.",
    ],
    tags: ["MongoDB", "Express.js", "React", "Node.js", "Tailwind CSS", "REST APIs", "Git"],
  },
];
