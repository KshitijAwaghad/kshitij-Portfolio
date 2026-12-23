"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState, type ReactNode } from "react";

import { playTick } from "@/features/portfolio/lib/sound";

export function CollapsibleRow({ title, meta, icon, defaultOpen = false, children }: {
  title: string;
  meta?: string;
  icon?: ReactNode;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const reduceMotion = useReducedMotion();
  const triggerId = useId();
  const panelId = useId();

  function handleToggle() {
    playTick("tick");
    setOpen((prev) => !prev);
  }

  return (
    <div>
      <button
        id={triggerId}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={handleToggle}
        className="group/tile panel-padding flex min-h-16 w-full cursor-pointer items-center gap-3 py-3 text-left transition-colors hover:bg-muted/35 focus-visible:-outline-offset-2"
      >
        {icon}
        <span className="grid min-w-0 flex-1 gap-1 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-4">
          <span className="min-w-0 text-sm font-medium wrap-break-word">{title}</span>
          {meta && <span className="font-mono text-xs text-muted-foreground">{meta}</span>}
        </span>
        <motion.span
          aria-hidden="true"
          animate={{ rotate: open ? 180 : 0 }}
          transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 360, damping: 28 }}
          className="shrink-0 text-muted-foreground"
        >
          <ChevronDown className="size-4" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={triggerId}
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 340, damping: 32, opacity: { duration: 0.16 } }}
            className="overflow-hidden"
          >
            <div className="panel-padding space-y-4 border-t border-border py-4 text-sm leading-relaxed">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
