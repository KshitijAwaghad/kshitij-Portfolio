import type { Metadata } from "next";

import { Divider } from "@/components/layout/divider";
import { awards } from "@/features/portfolio/data/awards";
import { education } from "@/features/portfolio/data/education";
import { experience } from "@/features/portfolio/data/experience";
import { links, socialLinks } from "@/features/portfolio/data/links";
import { stack } from "@/features/portfolio/data/stack";
import { About } from "@/features/portfolio/sections/about/about";
import { Awards } from "@/features/portfolio/sections/awards/awards";
import { Contact } from "@/features/portfolio/sections/contact/contact";
import { Contributions } from "@/features/portfolio/sections/contributions/contributions";
import { Education } from "@/features/portfolio/sections/education/education";
import { Experience } from "@/features/portfolio/sections/experience/experience";
import { Hero } from "@/features/portfolio/sections/hero/hero";
import { Overview } from "@/features/portfolio/sections/overview/overview";
import { Projects } from "@/features/portfolio/sections/projects/projects";
import { Socials } from "@/features/portfolio/sections/socials/socials";
import { Stack } from "@/features/portfolio/sections/stack/stack";

export const revalidate = 3600;
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Hero />
      <Overview />
      {socialLinks.length > 0 && <Socials />}
      <Divider />
      <About />
      {links.githubUsername && <><Divider /><Contributions /></>}
      {stack.length > 0 && <><Divider /><Stack /></>}
      {experience.length > 0 && <><Divider /><Experience /></>}
      <Divider />
      <Projects />
      {awards.length > 0 && <><Divider /><Awards /></>}
      {education.length > 0 && <><Divider /><Education /></>}
      <Divider />
      <Contact />
    </>
  );
}
