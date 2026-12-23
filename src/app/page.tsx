import type { Metadata } from "next";

import { Divider } from "@/components/layout/divider";
import { StaggerItem } from "@/components/layout/stagger";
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
      {/* Above the fold: rendered visible immediately without hiding on load */}
      <Hero />
      <Overview />
      {socialLinks.length > 0 && <Socials />}
      <Divider />
      {/* Below the fold: fade in and rise 8px, once only */}
      <StaggerItem><About /></StaggerItem>
      {links.githubUsername && <><Divider /><StaggerItem><Contributions /></StaggerItem></>}
      {stack.length > 0 && <><Divider /><StaggerItem><Stack /></StaggerItem></>}
      {experience.length > 0 && <><Divider /><StaggerItem><Experience /></StaggerItem></>}
      <Divider />
      <StaggerItem><Projects /></StaggerItem>
      {awards.length > 0 && <><Divider /><StaggerItem><Awards /></StaggerItem></>}
      {education.length > 0 && <><Divider /><StaggerItem><Education /></StaggerItem></>}
      <Divider />
      <StaggerItem><Contact /></StaggerItem>
    </>
  );
}
