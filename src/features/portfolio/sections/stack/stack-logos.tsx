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
                <span tabIndex={0} aria-label={name} className="grid size-11 place-items-center border border-border bg-muted">
                  <Image {...logo.light} alt="" sizes="24px" className="size-6 object-contain dark:hidden" />
                  <Image {...logo.dark} alt="" sizes="24px" className="hidden size-6 object-contain dark:block" />
                </span>
              </Tooltip.Trigger>
              <Tooltip.Portal>
                <Tooltip.Content sideOffset={4} collisionPadding={12} className="z-30 border border-border bg-background px-2 py-1 font-mono text-xs text-foreground">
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
