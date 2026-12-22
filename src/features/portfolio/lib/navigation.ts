import { awards } from "../data/awards";
import { education } from "../data/education";
import { experience } from "../data/experience";
import { links, socialLinks } from "../data/links";
import { posts } from "../data/posts";
import { stack } from "../data/stack";

export const sectionLinks = [
  { label: "Overview", href: "/#overview" },
  ...(socialLinks.length ? [{ label: "Social links", href: "/#socials" }] : []),
  { label: "About", href: "/#about" },
  ...(links.githubUsername ? [{ label: "GitHub contributions", href: "/#contributions" }] : []),
  ...(stack.length ? [{ label: "Stack", href: "/#stack" }] : []),
  ...(experience.length ? [{ label: "Experience", href: "/#experience" }] : []),
  { label: "Projects", href: "/#projects" },
  ...(awards.length ? [{ label: "Hackathons and awards", href: "/#awards" }] : []),
  ...(education.length ? [{ label: "Education", href: "/#education" }] : []),
  { label: "Contact", href: "/#contact" },
  ...(posts.length ? [{ label: "Blog", href: "/blog" }] : []),
];
