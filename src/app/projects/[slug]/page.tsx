import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { Article } from "@/components/layout/article";
import { Tags } from "@/components/layout/tags";
import { projects } from "@/features/portfolio/data/projects";
import { formatRange } from "@/features/portfolio/lib/dates";
import { ProjectLinks } from "@/features/portfolio/sections/projects/project-links";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.filter(({ writeup }) => writeup).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug && entry.writeup);
  if (!project) notFound();

  return { title: project.name, description: project.problem, alternates: { canonical: `/projects/${slug}` } };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project?.writeup) notFound();

  const { default: Content } = await project.writeup();

  return (
    <Article title={project.name} meta={formatRange(project.dates)} back={{ href: "/#projects", label: "Projects" }}>
      <div className="space-y-5">
        <Tags items={project.stack} />
        <ProjectLinks project={project} />
        {project.screenshot && <Image {...project.screenshot} alt={project.screenshot.alt} sizes="(max-width: 768px) 90vw, 720px" className="h-auto w-full border border-border" />}
        <div className="article-prose"><Content /></div>
      </div>
    </Article>
  );
}
