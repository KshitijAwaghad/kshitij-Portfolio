"use client";

import * as Tooltip from "@radix-ui/react-tooltip";
import Image from "next/image";

import type { StackTool } from "@/features/portfolio/data/stack";

export function StackLogos({ tools }: { tools: readonly StackTool[] }) {
  return (
    <Tooltip.Provider delayDuration={120}>
      <ul className="flex flex-wrap gap-2">
        {tools.map(({ name, logo }) => (
          <li key={name}>
            <Tooltip.Root>
              <Tooltip.Trigger asChild>
                <span
                  tabIndex={0}
                  aria-label={name}
                  className="group/logo grid size-11 place-items-center rounded-[5px] bg-muted/60 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent focus-visible:-translate-y-0.5 motion-reduce:hover:translate-y-0 dark:bg-muted/70 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)]"
                >
                  <Image {...logo.light} alt="" sizes="24px" className="size-6 object-contain transition-transform duration-200 group-hover/logo:scale-110 motion-reduce:group-hover/logo:scale-100 dark:hidden" />
                  <Image {...logo.dark} alt="" sizes="24px" className="hidden size-6 object-contain transition-transform duration-200 group-hover/logo:scale-110 motion-reduce:group-hover/logo:scale-100 dark:block" />
                </span>
              </Tooltip.Trigger>
              <Tooltip.Portal>
                <Tooltip.Content sideOffset={6} collisionPadding={12} className="z-30 rounded-[4px] border border-control-border bg-background px-2 py-1 font-mono text-xs text-foreground shadow-sm">
                  {name}
                </Tooltip.Content>
              </Tooltip.Portal>
            </Tooltip.Root>
          </li>
        ))}
      </ul>
    </Tooltip.Provider>
  );
}
