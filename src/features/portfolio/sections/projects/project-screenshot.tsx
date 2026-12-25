import Image from "next/image";

import type { Project } from "@/features/portfolio/data/projects";

export function ProjectScreenshot({ screenshot }: { screenshot: NonNullable<Project["screenshot"]> }) {
  const { caption, ...image } = screenshot;

  return (
    <figure className="overflow-hidden border border-border bg-background">
      <Image
        {...image}
        alt={image.alt}
        sizes="(max-width: 639px) calc(100vw - 58px), (max-width: 815px) calc(100vw - 98px), 718px"
        className="h-auto w-full"
      />
      <figcaption className="border-t border-border px-3 py-2 text-xs text-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  );
}
