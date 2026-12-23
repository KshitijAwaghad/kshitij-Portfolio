import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function IconSquare({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-8 shrink-0 place-items-center rounded-[4px] bg-muted/60 text-muted-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.85)] transition-colors duration-200 group-hover/tile:bg-accent group-hover/tile:text-foreground dark:bg-muted/70 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)]",
        className,
      )}
    >
      {children}
    </span>
  );
}
