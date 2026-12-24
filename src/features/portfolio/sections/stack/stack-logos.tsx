"use client";

import * as Tooltip from "@radix-ui/react-tooltip";
import Image from "next/image";

import type { StackTool } from "@/features/portfolio/data/stack";
import { playTick } from "@/features/portfolio/lib/sound";

export function StackLogos({ tools }: { tools: readonly StackTool[] }) {
  return (
    <Tooltip.Provider delayDuration={120}>
      <ul className="grid grid-cols-5 gap-2 sm:grid-cols-[repeat(13,minmax(0,1fr))]">
        {tools.map(({ name, href, logo }) => (
          <li key={name} className="min-w-0">
            <Tooltip.Root>
              <Tooltip.Trigger asChild>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  onClick={() => playTick("tick")}
                  className="group/logo relative block aspect-square w-full overflow-hidden rounded-[5px] bg-muted/60 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent focus-visible:-translate-y-0.5 motion-reduce:hover:translate-y-0 dark:bg-muted/70 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)]"
                >
                  <span className="absolute inset-2 flex items-center justify-center sm:inset-1.5">
                    <Image
                      {...logo.light}
                      alt=""
                      sizes="(min-width: 640px) 40px, 48px"
                      className="max-h-full max-w-full object-contain transition-transform duration-200 group-hover/logo:scale-110 motion-reduce:group-hover/logo:scale-100 dark:hidden"
                    />
                    <Image
                      {...logo.dark}
                      alt=""
                      sizes="(min-width: 640px) 40px, 48px"
                      className="hidden max-h-full max-w-full object-contain transition-transform duration-200 group-hover/logo:scale-110 motion-reduce:group-hover/logo:scale-100 dark:block"
                    />
                  </span>
                </a>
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
