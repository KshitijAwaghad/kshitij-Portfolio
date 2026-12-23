import { ChevronDown, FolderCode } from "lucide-react";
import Image from "next/image";

import { CollapsibleRow } from "@/components/layout/collapsible-row";
import { HoverList, HoverRow } from "@/components/layout/hover-list";
import { IconSquare } from "@/components/layout/icon-square";
import { Panel } from "@/components/layout/panel";
import { Tags } from "@/components/layout/tags";
import { projects, type Project } from "@/features/portfolio/data/projects";
import { formatRange } from "@/features/portfolio/lib/dates";

import { ProjectLinks } from "./project-links";

function ProjectRows({ items }: { items: readonly Project[] }) {
  return (
    <HoverList className="divide-y divide-border">
      {items.map((project) => (
        <HoverRow key={project.slug} id={project.slug}>
          <CollapsibleRow
            title={project.name}
            meta={formatRange(project.dates)}
            icon={<IconSquare>{project.logo ? (
              <Image {...project.logo} alt="" sizes="20px" className="size-5 object-contain" />
            ) : <FolderCode className="size-4" strokeWidth={1.5} />}</IconSquare>}
          >
            <p className="font-medium text-foreground">{project.hook}</p>
            <dl className="space-y-3">
              <div><dt className="font-medium">Problem</dt><dd className="text-muted-foreground">{project.problem}</dd></div>
              <div><dt className="font-medium">Architecture</dt><dd className="text-muted-foreground">{project.solution}</dd></div>
              <div><dt className="font-medium">Contribution</dt><dd className="text-muted-foreground">{project.contribution}</dd></div>
            </dl>
            <Tags items={project.stack} />
            <ProjectLinks project={project} includeWriteup />
            {project.screenshot && (
              <figure className="overflow-hidden border border-border bg-background">
                <div className="flex items-center gap-1.5 border-b border-border bg-muted/60 px-3 py-2" aria-hidden="true">
                  <span className="size-2 rounded-full bg-border" />
                  <span className="size-2 rounded-full bg-border" />
                  <span className="size-2 rounded-full bg-border" />
                  <span className="ml-2 truncate font-mono text-[11px] text-muted-foreground">
                    {project.live ? project.live.replace(/^https?:\/\//, "") : `${project.slug}.app`}
                  </span>
                </div>
                <Image
                  {...project.screenshot}
                  alt={project.screenshot.alt}
                  sizes="(max-width: 768px) 90vw, 720px"
                  className="h-auto w-full object-cover"
                />
              </figure>
            )}
          </CollapsibleRow>
        </HoverRow>
      ))}
    </HoverList>
  );
}

export function Projects() {
  return (
    <Panel id="projects" title="Projects">
      {projects.length ? <ProjectRows items={projects.slice(0, 4)} /> : (
        <p className="panel-padding py-5 text-sm text-muted-foreground">TODO · Add featured projects.</p>
      )}
      {projects.length > 4 && (
        <details className="group/more border-t border-border">
          <summary className="panel-padding flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 text-sm font-medium hover:bg-muted focus-visible:-outline-offset-2 [&::-webkit-details-marker]:hidden">
            <span className="group-open/more:hidden">Show more</span>
            <span className="hidden group-open/more:inline">Show less</span>
            <ChevronDown aria-hidden="true" className="size-4 group-open/more:rotate-180" />
          </summary>
          <div className="border-t border-border"><ProjectRows items={projects.slice(4)} /></div>
        </details>
      )}
    </Panel>
  );
}
