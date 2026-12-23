"use client";

import { Moon, Sun } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import type { MouseEvent } from "react";
import { flushSync } from "react-dom";

import { Button } from "@/components/ui/button";
import { playTick } from "@/features/portfolio/lib/sound";
import { SPRING } from "@/lib/motion";

type DocumentWithTransition = Document & {
  startViewTransition?: (callback: () => void) => { ready: Promise<void> };
};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const reduceMotion = useReducedMotion();

  function handleToggle(event: MouseEvent<HTMLButtonElement>) {
    playTick("toggle");
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    const doc = document as DocumentWithTransition;

    if (reduceMotion || typeof doc.startViewTransition !== "function") {
      setTheme(nextTheme);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = doc.startViewTransition(() => {
      flushSync(() => setTheme(nextTheme));
    });

    void transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 420,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    }).catch(() => {
      // Ignore transition cancellation if toggled rapidly.
    });
  }

  return (
    <Button
      type="button"
      aria-label="Toggle color theme"
      variant="outline"
      size="icon"
      onClick={handleToggle}
    >
      <motion.span
        key={resolvedTheme ?? "theme"}
        initial={reduceMotion ? false : { rotate: -30, scale: 0.85, opacity: 0.6 }}
        animate={{ rotate: 0, scale: 1, opacity: 1 }}
        transition={reduceMotion ? { duration: 0 } : SPRING}
        className="grid place-items-center"
      >
        <Moon aria-hidden="true" className="size-4 dark:hidden" />
        <Sun aria-hidden="true" className="hidden size-4 dark:block" />
      </motion.span>
    </Button>
  );
}
