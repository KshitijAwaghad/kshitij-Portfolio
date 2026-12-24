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
  givenName: "Kshitij Awaghad",
  familyName: "Awaghad",
  monogram: "KA",
  role: "Full-Stack Developer",
  city: "Pune",
  workPreference: "Open to Relocate or Remote",
  availability: "Internship and freelance",
  contactMessage: "I’m looking for internships and freelance work.",
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  taglines: ["Full Stack Developer", "Building clean web experiences", "Turning ideas into products"],
  avatar: {
    src: "/avatar.png",
    width: 192,
    height: 192,
    alt: "Portrait avatar of Kshitij Awaghad",
  },
  about: [
    "I’m a full-stack developer, currently pursuing my Bachlor's Degree in Pune.",
    "Enjoys building clean, fast and user-friendly web applications. I like working across the stack-from polished interfaces to the APIs and data behind them-and I care about writing code that is readable and maintainable.",
    "Always learning about system design, backend architecture and better UI craft",
    "Open to software engineering internships, open-source collaborations, and side projects. Reach out if you'd like to collaborate or chat about tech."
  ],
};
