import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Frame({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("site-frame", className)}>{children}</div>;
}
