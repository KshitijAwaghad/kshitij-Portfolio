import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Article } from "@/components/layout/article";
import { Tags } from "@/components/layout/tags";
import { projects } from "@/features/portfolio/data/projects";
import { formatRange } from "@/features/portfolio/lib/dates";
import { ProjectLinks } from "@/features/portfolio/sections/projects/project-links";
import { ProjectScreenshot } from "@/features/portfolio/sections/projects/project-screenshot";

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
        <ProjectLinks project={project} />
        {project.screenshot && <ProjectScreenshot screenshot={project.screenshot} />}
        <div className="article-prose">
          <h2>Problem</h2>
          <p>{project.problem}</p>
          <Content />
        </div>
        <section className="space-y-3" aria-labelledby="project-stack">
          <h2 id="project-stack" className="text-[1.375rem] leading-tight font-semibold">Stack</h2>
          <Tags items={project.stack} />
        </section>
      </div>
    </Article>
  );
}
