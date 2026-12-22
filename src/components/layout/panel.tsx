import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type PanelProps = {
  id: string;
  title: string;
  hideTitle?: boolean;
  className?: string;
  children: ReactNode;
};

export function Panel({ id, title, hideTitle, className, children }: PanelProps) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-heading`} className={cn("section-rule", className)}>
      <h2
        id={`${id}-heading`}
        className={hideTitle ? "sr-only" : "panel-padding border-b border-border py-3 text-xl font-semibold tracking-tight"}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
