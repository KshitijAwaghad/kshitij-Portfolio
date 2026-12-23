"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { SPRING } from "@/lib/motion";

export function StaggerItem({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ ...SPRING, opacity: { duration: 0.35, ease: "easeOut" } }}
    >
      {children}
    </motion.div>
  );
}
