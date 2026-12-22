import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

export function CollapsibleRow({ title, meta, icon, children }: {
  title: string;
  meta?: string;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <details className="group/row">
      <summary className="panel-padding flex min-h-16 cursor-pointer list-none items-center gap-3 py-3 hover:bg-muted focus-visible:-outline-offset-2 [&::-webkit-details-marker]:hidden">
        {icon}
        <span className="grid min-w-0 flex-1 gap-1 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-4">
          <span className="min-w-0 text-sm font-medium wrap-break-word">{title}</span>
          {meta && <span className="font-mono text-xs text-muted-foreground">{meta}</span>}
        </span>
        <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-muted-foreground group-open/row:rotate-180" />
      </summary>
      <div className="panel-padding space-y-4 border-t border-border py-4 text-sm leading-relaxed">{children}</div>
    </details>
  );
}
