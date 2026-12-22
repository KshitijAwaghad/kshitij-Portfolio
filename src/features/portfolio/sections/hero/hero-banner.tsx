"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { PointerEvent } from "react";
import { useRef } from "react";

import { JunctionMarkers } from "@/components/layout/junction-markers";

export function HeroBanner({ monogram }: { monogram: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 220, damping: 24, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 220, damping: 24, mass: 0.5 });

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx * 14);
    rawY.set(ny * 10);
  }

  function handlePointerLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="section-rule relative grid h-36 place-items-center overflow-hidden bg-background sm:h-48"
    >
      <JunctionMarkers position="both" />

      {/* Subtle dotted matrix background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-75"
        style={{
          backgroundImage: "radial-gradient(var(--control-border) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />

      {/* Soft vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,var(--surface)_100%)] opacity-80"
      />

      {/* Interactive geometric monogram / pixel-art motif */}
      <motion.div
        style={reduceMotion ? undefined : { x, y }}
        whileHover={reduceMotion ? undefined : { scale: 1.03 }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
        className="relative z-10 flex items-center gap-3 border border-border bg-(--surface)/90 px-4 py-2.5 backdrop-blur-xs select-none"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 28 28"
          className="size-6 text-foreground sm:size-7"
          fill="currentColor"
        >
          {/* Crisp pixel-art K + A geometric glyph */}
          <rect x="2" y="4" width="4" height="20" />
          <rect x="6" y="12" width="4" height="4" />
          <rect x="10" y="8" width="4" height="4" />
          <rect x="10" y="16" width="4" height="4" />
          <rect x="14" y="4" width="4" height="4" />
          <rect x="14" y="20" width="4" height="4" />
          <rect x="22" y="4" width="4" height="4" className="text-emerald-500" />
          <rect x="22" y="12" width="4" height="12" className="text-muted-foreground/40" />
        </svg>
        <span className="font-mono text-sm font-semibold tracking-[0.18em] text-foreground sm:text-base">
          {monogram}
        </span>
      </motion.div>
    </div>
  );
}
