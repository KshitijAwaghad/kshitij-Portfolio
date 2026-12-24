"use client";

import { useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import { useEffect, useRef, type ReactNode } from "react";

const FLAME_HEIGHTS = [7, 11, 16, 23, 18, 25, 14, 17, 8] as const;
const EMBER_PHASES = Array.from({ length: 14 }, (_, i) => i / 14);
const SMOKE_PHASES = Array.from({ length: 16 }, (_, i) => i / 16);

const DARK_PALETTE = {
  dotIdle: "#27272a",
  dotLit: "#0c4a6e",
  swordBlade: "#9f9fa9",
  swordPommel: "#38bdf8",
  flameOuter: "#0369a1",
  flameMid: "#009cf5",
  flameCore: "#e0f2fe",
  logTop: "#52525b",
  logBase: "#27272a",
  ember: "#38bdf8",
};

const LIGHT_PALETTE = {
  dotIdle: "#e4e4e7",
  dotAsh: "#d4d4d8",
  swordBlade: "#52525b",
  swordPommel: "#71717a",
  logTop: "#52525b",
  logBase: "#27272a",
  ash: "#a1a1aa",
  smokeDark: "#71717a",
  smokeMid: "#a1a1aa",
  smokeLight: "#d4d4d8",
};

export function HeroBanner({ children }: { children?: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId: number | null = null;
    let lastTimestamp: number | null = null;
    let elapsedSeconds = 0;
    let isInView = true;
    let isTabVisible = document.visibilityState === "visible";

    function syncSize() {
      if (!container || !canvas || !ctx) return;
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
    }

    function rectFill(x: number, y: number, w: number, h: number, color: string) {
      ctx!.fillStyle = color;
      ctx!.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    }

    function drawFrame() {
      if (!ctx || width <= 0 || height <= 0) return;

      const isDark = resolvedTheme === "dark" || document.documentElement.classList.contains("dark");
      const s = elapsedSeconds;
      const flick = reduceMotion ? 1 : 1 + Math.sin(s * 7) * 0.08 + Math.sin(s * 13) * 0.05;

      // Pixel scale fits neatly across the merged top + middle row
      const px = width < 380 ? 2 : 3;
      const gy = height;
      const fx = Math.round(width < 380 ? width * 0.8 : Math.min(width - 104, width * 0.78));

      ctx.clearRect(0, 0, width, height);

      // Staggered dot field (illuminated in dark mode, quiet ash in light mode)
      const dotSize = px === 2 ? 2 : 3;
      const stepX = px === 2 ? 12 : 16;
      const stepY = px === 2 ? 7 : 9;
      const topY = Math.max(stepY, Math.round(gy * 0.42));

      for (let y = topY, row = 0; y < gy - 2; y += stepY, row++) {
        for (let x = (row % 2) * (stepX / 2); x < width - 2; x += stepX) {
          const dist = Math.hypot((x - fx) / 2.2, y - gy);
          if (isDark) {
            const litRadius = (width < 380 ? 48 : 70) * flick;
            rectFill(x, y, dotSize, dotSize, dist < litRadius ? DARK_PALETTE.dotLit : DARK_PALETTE.dotIdle);
          } else {
            const ashRadius = width < 380 ? 34 : 48;
            rectFill(x, y, dotSize, dotSize, dist < ashRadius ? LIGHT_PALETTE.dotAsh : LIGHT_PALETTE.dotIdle);
          }
        }
      }

      if (isDark) {
        // Upright sword planted into the active bonfire
        rectFill(fx - px * 0.5, gy - 17 * px, px, 15 * px, DARK_PALETTE.swordBlade);
        rectFill(fx - 2.5 * px, gy - 14 * px, 5 * px, px, DARK_PALETTE.swordBlade);
        rectFill(fx - px * 0.5, gy - 19 * px, px, 2 * px, DARK_PALETTE.swordPommel);

        // Flickering pixel flames
        FLAME_HEIGHTS.forEach((baseH, i) => {
          const wave = reduceMotion ? 1 : 1 + 0.22 * Math.sin(s * 9 + i * 2);
          const hUnits = Math.max(1, Math.round((baseH * wave) / 3));
          const fh = hUnits * px;
          const xPos = fx - 4.5 * px + i * px;
          rectFill(xPos, gy - 2 * px - fh, px, fh, DARK_PALETTE.flameOuter);
          rectFill(xPos, gy - 2 * px - fh * 0.6, px, fh * 0.6, DARK_PALETTE.flameMid);
          if (i > 2 && i < 6) {
            rectFill(xPos, gy - 5 * px, px, 3 * px, DARK_PALETTE.flameCore);
          }
        });

        // Bonfire log base
        rectFill(fx - 6 * px, gy - 2 * px, 12 * px, px, DARK_PALETTE.logTop);
        rectFill(fx - 7 * px, gy - px, 14 * px, px, DARK_PALETTE.logBase);

        // Rising pixel embers
        EMBER_PHASES.forEach((phase, i) => {
          const k = reduceMotion ? phase : (phase + s * 0.13) % 1;
          ctx.globalAlpha = (1 - k) * 0.9;
          const ex = fx + Math.round(Math.sin(k * 6 + i) * (2 + k * 9)) * px;
          const ey = Math.round(gy - (10 + k * 34) * px);
          if (ey > 2) {
            rectFill(ex, ey, px, px, DARK_PALETTE.ember);
          }
        });
        ctx.globalAlpha = 1;
      } else {
        // Light theme: extinguished bonfire with sword in ashes & gentle curling smoke
        rectFill(fx - px * 0.5, gy - 17 * px, px, 15 * px, LIGHT_PALETTE.swordBlade);
        rectFill(fx - 2.5 * px, gy - 14 * px, 5 * px, px, LIGHT_PALETTE.swordBlade);
        rectFill(fx - px * 0.5, gy - 19 * px, px, 2 * px, LIGHT_PALETTE.swordPommel);

        // Small ash mound & charred logs
        rectFill(fx - 4 * px, gy - 3 * px, 8 * px, px, LIGHT_PALETTE.ash);
        rectFill(fx - 6 * px, gy - 2 * px, 12 * px, px, LIGHT_PALETTE.logTop);
        rectFill(fx - 7 * px, gy - px, 14 * px, px, LIGHT_PALETTE.logBase);
        rectFill(fx - 2 * px, gy - 3 * px, px, px, LIGHT_PALETTE.logTop);
        rectFill(fx + 2 * px, gy - 3 * px, px, px, LIGHT_PALETTE.logTop);

        // Rising curling pixel smoke puffs (expanding & fading softly)
        SMOKE_PHASES.forEach((phase, i) => {
          const k = reduceMotion ? phase : (phase + s * 0.085) % 1;
          const sway = Math.sin(k * 5 + i * 0.8) * (1.2 + k * 4.5);
          const puffX = fx + Math.round(sway + k * 2.5) * px;
          const puffY = Math.round(gy - (4 + k * 34) * px);
          if (puffY < 0) return;

          const sizeUnits = k < 0.25 ? 1 : k < 0.65 ? 2 : 3;
          const color =
            k < 0.25 ? LIGHT_PALETTE.smokeDark : k < 0.6 ? LIGHT_PALETTE.smokeMid : LIGHT_PALETTE.smokeLight;
          ctx.globalAlpha = Math.max(0, (1 - k) * (k < 0.12 ? k / 0.12 : 1) * 0.72);
          rectFill(puffX - (sizeUnits * px) / 2, puffY, sizeUnits * px, px, color);
          if (sizeUnits >= 2) {
            rectFill(puffX - px * 0.5, puffY - px, Math.min(2, sizeUnits) * px, px, color);
          }
        });
        ctx.globalAlpha = 1;
      }
    }

    function tick(timestamp: number) {
      if (lastTimestamp === null) lastTimestamp = timestamp;
      const dt = Math.min(Math.max((timestamp - lastTimestamp) / 1000, 0), 0.05);
      lastTimestamp = timestamp;
      elapsedSeconds += dt;
      drawFrame();

      if (isInView && isTabVisible && !reduceMotion) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function startLoop() {
      if (reduceMotion) {
        drawFrame();
        return;
      }
      if (rafId === null && isInView && isTabVisible) {
        lastTimestamp = null;
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function stopLoop() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTimestamp = null;
    }

    syncSize();
    drawFrame();

    const resizeObserver = new ResizeObserver(() => {
      syncSize();
      drawFrame();
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isInView = entry?.isIntersecting ?? true;
        if (isInView && isTabVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(container);

    function handleVisibilityChange() {
      isTabVisible = document.visibilityState === "visible";
      if (isInView && isTabVisible) startLoop();
      else stopLoop();
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);
    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [resolvedTheme, reduceMotion]);

  return (
    <div
      ref={containerRef}
      className="relative flex min-h-[96px] w-full flex-1 flex-col justify-end overflow-hidden border-b border-border bg-(--surface) sm:min-h-0"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full"
      />
      <div className="relative z-10 px-3 pb-2.5 sm:px-4 sm:pb-3">
        {children}
      </div>
    </div>
  );
}
