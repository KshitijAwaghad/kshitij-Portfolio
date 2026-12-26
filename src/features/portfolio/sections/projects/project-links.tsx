import { ArrowUpRight, Code2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Project } from "@/features/portfolio/data/projects";

export function ProjectLinks({ project }: { project: Project }) {
  if (!project.live && !project.repo) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {project.live && (
        <Button asChild variant="outline"><a href={project.live}><ArrowUpRight aria-hidden="true" className="size-4" /> Live site</a></Button>
      )}
      {project.repo && (
        <Button asChild variant="outline"><a href={project.repo}><Code2 aria-hidden="true" className="size-4" /> Repository</a></Button>
      )}
    </div>
  );
}
