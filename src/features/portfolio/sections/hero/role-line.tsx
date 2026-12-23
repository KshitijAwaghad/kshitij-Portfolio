"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { SPRING } from "@/lib/motion";

export function RoleLine({ phrases }: { phrases: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || phrases.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % phrases.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [phrases.length, reduceMotion]);

  const currentPhrase = reduceMotion ? phrases[0] : phrases[index % phrases.length];

  return (
    <p className="relative h-5 overflow-hidden font-mono text-xs leading-5 text-muted-foreground sm:text-sm">
      <span className="sr-only">{phrases.join(" · ")}</span>
      {reduceMotion ? (
        <span aria-hidden="true">{phrases[0]}</span>
      ) : (
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={currentPhrase}
            aria-hidden="true"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ ...SPRING, opacity: { duration: 0.22 } }}
            className="block whitespace-nowrap"
          >
            {currentPhrase}
          </motion.span>
        </AnimatePresence>
      )}
    </p>
  );
}
