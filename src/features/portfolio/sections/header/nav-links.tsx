"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useState } from "react";

import { SPRING } from "@/lib/motion";

type NavItem = { label: string; href: string };

export function NavLinks({ links }: { links: readonly NavItem[] }) {
  const [active, setActive] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <nav
      aria-label="Sections"
      className="flex min-w-0 items-center sm:gap-1"
      onMouseLeave={() => setActive(null)}
    >
      {links.map(({ label, href }) => {
        const isActive = active === href;
        return (
          <Link
            key={href}
            href={href}
            onMouseEnter={() => setActive(href)}
            onFocus={() => setActive(href)}
            onBlur={() => setActive(null)}
            className="relative flex min-h-9 items-center rounded-[4px] px-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground sm:px-2.5 sm:text-sm"
          >
            {isActive && (
              <motion.span
                aria-hidden="true"
                layoutId={reduceMotion ? undefined : "header-nav-highlight"}
                transition={reduceMotion ? { duration: 0 } : SPRING}
                className="pointer-events-none absolute inset-0 rounded-[4px] bg-muted"
              />
            )}
            <span className="relative z-10">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
