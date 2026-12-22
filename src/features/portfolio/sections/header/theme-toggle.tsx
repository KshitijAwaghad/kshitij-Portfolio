"use client";

import { Moon, Sun } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import { playTick } from "@/features/portfolio/lib/sound";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const reduceMotion = useReducedMotion();

  function handleToggle() {
    playTick("toggle");
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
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
        transition={{ type: "spring", stiffness: 320, damping: 22 }}
        className="grid place-items-center"
      >
        <Moon aria-hidden="true" className="size-4 dark:hidden" />
        <Sun aria-hidden="true" className="hidden size-4 dark:block" />
      </motion.span>
    </Button>
  );
}
