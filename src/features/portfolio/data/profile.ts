import type { ImageAsset } from "./types";

type Profile = {
  name: string;
  givenName: string;
  familyName: string;
  monogram: string;
  role: string;
  city: string;
  workPreference: string;
  availability: string;
  contactMessage: string;
  timeZone: string;
  timeZoneLabel: string;
  taglines: readonly string[];
  about: readonly string[];
  avatar?: ImageAsset;
  pronouns?: string;
  interest?: { name: string; note?: string };
};

export const profile: Profile = {
  name: "Kshitij Awaghad",
  givenName: "Kshitij",
  familyName: "Awaghad",
  monogram: "KA",
  role: "Full-Stack Developer",
  city: "Pune",
  workPreference: "On-Site or Remote",
  availability: "Internship and freelance",
  contactMessage: "I’m looking for internships and freelance work.",
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  taglines: ["Full-Stack Developer", "Open to internships and freelance work"],
  about: [
    "I’m a full-stack developer in Pune, studying Electronics and Computer Engineering at Zeal College of Engineering and Research. I build web applications with React, Next.js, and the MERN stack.",
    "I’ve built a campus grievance management simulation and an e-commerce frontend. I care about responsive interfaces, reusable components, and code that’s easy to maintain.",
  ],
};
