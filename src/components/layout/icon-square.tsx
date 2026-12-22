import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function IconSquare({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("grid size-8 shrink-0 place-items-center border border-border bg-muted text-muted-foreground", className)}>
      {children}
    </span>
  );
}
