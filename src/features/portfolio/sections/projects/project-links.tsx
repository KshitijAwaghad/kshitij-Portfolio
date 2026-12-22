import { ArrowUpRight, BookOpen, Code2 } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import type { Project } from "@/features/portfolio/data/projects";

export function ProjectLinks({ project, includeWriteup = false }: { project: Project; includeWriteup?: boolean }) {
  if (!project.live && !project.repo && !(includeWriteup && project.writeup)) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {project.live && (
        <Button asChild variant="outline"><a href={project.live}><ArrowUpRight aria-hidden="true" className="size-4" /> Live site</a></Button>
      )}
      {project.repo && (
        <Button asChild variant="outline"><a href={project.repo}><Code2 aria-hidden="true" className="size-4" /> Repository</a></Button>
      )}
      {includeWriteup && project.writeup && (
        <Button asChild variant="outline">
          <Link href={`/projects/${project.slug}`}><BookOpen aria-hidden="true" className="size-4" /> Write-up</Link>
        </Button>
      )}
    </div>
  );
}
