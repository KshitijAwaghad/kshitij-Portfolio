"use client";

import { motion, useReducedMotion } from "motion/react";
import { createContext, useContext, useId, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";
import { SPRING } from "@/lib/motion";

type HoverListContextValue = {
  activeId: string | null;
  setActiveId: (id: string | null) => void;
  layoutGroup: string;
};

const HoverListContext = createContext<HoverListContextValue | null>(null);

export function HoverList({
  as = "ul",
  className,
  children,
}: {
  as?: "ul" | "ol";
  className?: string;
  children: ReactNode;
}) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const layoutGroup = useId();
  const Tag = as;

  return (
    <HoverListContext.Provider value={{ activeId, setActiveId, layoutGroup }}>
      <Tag className={className} onMouseLeave={() => setActiveId(null)}>
        {children}
      </Tag>
    </HoverListContext.Provider>
  );
}

export function HoverRow({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  const ctx = useContext(HoverListContext);
  const reduceMotion = useReducedMotion();
  const isActive = ctx?.activeId === id;

  return (
    <li
      className={cn("relative", className)}
      onMouseEnter={() => ctx?.setActiveId(id)}
      onFocusCapture={() => ctx?.setActiveId(id)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          ctx?.setActiveId(null);
        }
      }}
    >
      {isActive && ctx && (
        <motion.span
          aria-hidden="true"
          layoutId={reduceMotion ? undefined : `row-highlight-${ctx.layoutGroup}`}
          transition={reduceMotion ? { duration: 0 } : SPRING}
          className="pointer-events-none absolute inset-0 bg-muted/50"
        />
      )}
      <div className="relative z-10">{children}</div>
    </li>
  );
}
