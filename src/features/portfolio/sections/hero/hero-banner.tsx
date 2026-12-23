"use client";

import { useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";

import { JunctionMarkers } from "@/components/layout/junction-markers";
import { playTick } from "@/features/portfolio/lib/sound";

type WaveLayer = {
  yRatio: number;
  amplitude: number;
  wavelength: number;
  speed: number;
  secondaryAmplitude: number;
  secondaryWavelength: number;
  secondarySpeed: number;
  lineWidth: number;
  alpha: number;
};

type Ripple = {
  x: number;
  y: number;
  age: number;
  duration: number;
  strength: number;
};

const WAVES: readonly WaveLayer[] = [
  // Back wave (slower, higher)
  {
    yRatio: 0.62,
    amplitude: 4.5,
    wavelength: 150,
    speed: 0.75,
    secondaryAmplitude: 2,
    secondaryWavelength: 78,
    secondarySpeed: -0.45,
    lineWidth: 1,
    alpha: 0.28,
  },
  // Middle wave (supports the sailboat)
  {
    yRatio: 0.72,
    amplitude: 6,
    wavelength: 185,
    speed: 1.15,
    secondaryAmplitude: 2.5,
    secondaryWavelength: 92,
    secondarySpeed: 0.6,
    lineWidth: 1.25,
    alpha: 0.55,
  },
  // Front wave (faster, lower, crispest)
  {
    yRatio: 0.83,
    amplitude: 7.5,
    wavelength: 210,
    speed: 1.65,
    secondaryAmplitude: 3,
    secondaryWavelength: 105,
    secondarySpeed: -0.8,
    lineWidth: 1.35,
    alpha: 0.85,
  },
];

const STARS: readonly { x: number; y: number; r: number }[] = [
  { x: 0.12, y: 0.2, r: 1 },
  { x: 0.23, y: 0.14, r: 1.2 },
  { x: 0.34, y: 0.28, r: 0.9 },
  { x: 0.47, y: 0.16, r: 1.1 },
  { x: 0.58, y: 0.25, r: 0.8 },
  { x: 0.69, y: 0.18, r: 1.2 },
  { x: 0.76, y: 0.32, r: 0.9 },
  { x: 0.91, y: 0.29, r: 1 },
];

function sampleWaveY(wave: WaveLayer, x: number, height: number, time: number, windMag: number): number {
  const baseY = height * wave.yRatio;
  const k1 = (Math.PI * 2) / wave.wavelength;
  const k2 = (Math.PI * 2) / wave.secondaryWavelength;
  const ampScale = 1 + windMag * 0.75;
  return (
    baseY +
    wave.amplitude * ampScale * Math.sin(k1 * x - wave.speed * time) +
    wave.secondaryAmplitude * ampScale * Math.sin(k2 * x - wave.secondarySpeed * time)
  );
}

function sampleWaveSlope(wave: WaveLayer, x: number, time: number, windMag: number): number {
  const k1 = (Math.PI * 2) / wave.wavelength;
  const k2 = (Math.PI * 2) / wave.secondaryWavelength;
  const ampScale = 1 + windMag * 0.75;
  return (
    wave.amplitude * ampScale * k1 * Math.cos(k1 * x - wave.speed * time) +
    wave.secondaryAmplitude * ampScale * k2 * Math.cos(k2 * x - wave.secondarySpeed * time)
  );
}

function drawSky(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  isDark: boolean,
  fg: string,
  muted: string,
) {
  const celestialX = width * 0.84;
  const celestialY = height * 0.26;

  if (isDark) {
    ctx.save();
    ctx.fillStyle = muted;
    for (const star of STARS) {
      ctx.globalAlpha = 0.45;
      ctx.beginPath();
      ctx.arc(width * star.x, height * star.y, star.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 0.75;
    ctx.strokeStyle = fg;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(celestialX, celestialY, 11, -Math.PI * 0.35, Math.PI * 0.65, false);
    ctx.arc(celestialX + 4.5, celestialY - 2.5, 9, Math.PI * 0.55, -Math.PI * 0.45, true);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  } else {
    ctx.save();
    ctx.strokeStyle = fg;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(celestialX, celestialY, 9.5, 0, Math.PI * 2);
    ctx.stroke();

    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(celestialX + Math.cos(angle) * 13.5, celestialY + Math.sin(angle) * 13.5);
      ctx.lineTo(celestialX + Math.cos(angle) * 17, celestialY + Math.sin(angle) * 17);
      ctx.stroke();
    }
    ctx.restore();
  }
}

function drawLighthouse(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  isDark: boolean,
  reduceMotion: boolean | null,
  fg: string,
  surface: string,
) {
  const baseX = Math.max(44, Math.min(82, width * 0.12));
  const baseY = height * 0.7;

  ctx.save();
  ctx.strokeStyle = fg;
  ctx.fillStyle = surface;
  ctx.lineWidth = 1.25;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.beginPath();
  ctx.moveTo(baseX - 24, baseY + 10);
  ctx.lineTo(baseX - 16, baseY - 2);
  ctx.lineTo(baseX - 4, baseY - 4);
  ctx.lineTo(baseX + 12, baseY - 1);
  ctx.lineTo(baseX + 24, baseY + 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  const towerBottomY = baseY - 3;
  const towerTopY = baseY - 50;
  ctx.beginPath();
  ctx.moveTo(baseX - 8, towerBottomY);
  ctx.lineTo(baseX - 5, towerTopY);
  ctx.lineTo(baseX + 5, towerTopY);
  ctx.lineTo(baseX + 8, towerBottomY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(baseX - 6.6, baseY - 24);
  ctx.lineTo(baseX + 6.6, baseY - 24);
  ctx.moveTo(baseX - 5.9, baseY - 34);
  ctx.lineTo(baseX + 5.9, baseY - 34);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(baseX - 7.5, towerTopY);
  ctx.lineTo(baseX + 7.5, towerTopY);
  ctx.stroke();

  const lanternTopY = towerTopY - 9;
  ctx.beginPath();
  ctx.rect(baseX - 4, lanternTopY, 8, 9);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(baseX - 5.5, lanternTopY);
  ctx.lineTo(baseX, lanternTopY - 6);
  ctx.lineTo(baseX + 5.5, lanternTopY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (isDark) {
    const lanternCenterY = lanternTopY + 4.5;
    const sweep = reduceMotion ? 0.15 : Math.sin(time * 0.7) * 0.28 + 0.12;
    const beamLength = Math.min(width * 0.34, 220);

    ctx.save();
    const grad = ctx.createLinearGradient(baseX, lanternCenterY, baseX + beamLength, lanternCenterY);
    grad.addColorStop(0, fg);
    grad.addColorStop(1, "transparent");
    ctx.fillStyle = grad;
    ctx.globalAlpha = 0.12;

    ctx.translate(baseX, lanternCenterY);
    ctx.rotate(sweep);
    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.lineTo(beamLength, -24);
    ctx.lineTo(beamLength, 24);
    ctx.lineTo(0, 2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();
}

function drawSailboat(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  tilt: number,
  wind: number,
  fg: string,
  surface: string,
) {
  const windMag = Math.min(1, Math.abs(wind));
  const sailBillow = wind * 7;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);

  ctx.strokeStyle = fg;
  ctx.fillStyle = surface;
  ctx.lineWidth = 1.3;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Hull
  ctx.beginPath();
  ctx.moveTo(-17, -2);
  ctx.lineTo(17, -2);
  ctx.lineTo(12, 5);
  ctx.lineTo(-12, 5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Mast
  ctx.beginPath();
  ctx.moveTo(-1, -2);
  ctx.lineTo(-1, -34);
  ctx.stroke();

  // Mainsail (fills outward with wind)
  ctx.beginPath();
  ctx.moveTo(-1, -32);
  ctx.quadraticCurveTo(-11 + sailBillow * 0.65 - windMag * 2, -18, -12, -6);
  ctx.lineTo(-1, -6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Jib (fills outward with wind)
  ctx.beginPath();
  ctx.moveTo(-1, -30);
  ctx.quadraticCurveTo(9 + sailBillow * 0.85 + windMag * 2, -18, 12, -6);
  ctx.lineTo(-1, -6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

function drawRipples(ctx: CanvasRenderingContext2D, ripples: readonly Ripple[], fg: string) {
  for (const ripple of ripples) {
    const progress = ripple.age / ripple.duration;
    const radiusX = 8 + progress * 44;
    const radiusY = 2.5 + progress * 11;
    const alpha = (1 - progress) * 0.45;

    ctx.save();
    ctx.strokeStyle = fg;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(ripple.x, ripple.y, radiusX, radiusY, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

export function HeroBanner() {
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
    let elapsedTime = 0;
    let isInView = true;
    let isTabVisible = document.visibilityState === "visible";

    // Boat & wind state
    let wind = 0; // -1..1 directional wind
    let boatDrift = 0; // horizontal offset from center
    let boatY: number | null = null;
    let boatTilt = 0;
    let lastPointerX: number | null = null;

    // Ripple rock state
    const ripples: Ripple[] = [];
    let rockTiltVelocity = 0;
    let rockTilt = 0;
    let rockBobVelocity = 0;
    let rockBob = 0;

    function getThemeColors() {
      const styles = getComputedStyle(document.documentElement);
      const surface = styles.getPropertyValue("--surface").trim() || "#ffffff";
      const fg = styles.getPropertyValue("--foreground").trim() || "#18181b";
      const muted = styles.getPropertyValue("--muted-foreground").trim() || "#71717a";
      const isDark = resolvedTheme === "dark" || document.documentElement.classList.contains("dark");
      return { surface, fg, muted, isDark };
    }

    function syncSize() {
      if (!container || !canvas || !ctx) return;
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function renderFrame(dt: number) {
      if (!ctx || width <= 0 || height <= 0) return;

      const { surface, fg, muted, isDark } = getThemeColors();
      ctx.clearRect(0, 0, width, height);

      // Decay wind calmly over ~3.5s
      if (!reduceMotion && dt > 0) {
        wind *= Math.exp(-0.55 * dt);
        if (Math.abs(wind) < 0.005) wind = 0;

        // Gentle horizontal drift with wind, easing back toward center when calm
        const maxDrift = Math.min(72, width * 0.14);
        boatDrift += wind * 26 * dt;
        boatDrift *= Math.exp(-0.35 * dt);
        boatDrift = Math.max(-maxDrift, Math.min(maxDrift, boatDrift));

        // Damped spring for ripple rocking
        const springK = 28;
        const damping = 4.2;
        rockTiltVelocity += (-springK * rockTilt - damping * rockTiltVelocity) * dt;
        rockTilt += rockTiltVelocity * dt;
        rockBobVelocity += (-springK * rockBob - damping * rockBobVelocity) * dt;
        rockBob += rockBobVelocity * dt;

        // Advance ripples
        for (let i = ripples.length - 1; i >= 0; i--) {
          ripples[i].age += dt;
          if (ripples[i].age >= ripples[i].duration) {
            ripples.splice(i, 1);
          }
        }
      }

      const windMag = Math.min(1, Math.abs(wind));
      const waveTime = elapsedTime * (1 + windMag * 0.35);

      drawSky(ctx, width, height, isDark, fg, muted);

      const middleWave = WAVES[1];
      const baseBoatX = Math.max(width * 0.32, width * 0.48);
      const boatX = baseBoatX + boatDrift;
      const targetY = sampleWaveY(middleWave, boatX, height, waveTime, windMag);
      const slope = sampleWaveSlope(middleWave, boatX, waveTime, windMag);
      const targetTilt = Math.atan(slope) * 0.9 + wind * 0.08;

      if (boatY === null || reduceMotion) {
        boatY = targetY;
        boatTilt = targetTilt;
      } else {
        const ease = 1 - Math.exp(-8 * dt);
        boatY += (targetY - boatY) * ease;
        boatTilt += (targetTilt - boatTilt) * ease;
      }

      const step = 4;

      // Draw back wave, lighthouse, middle wave, boat, ripples, then front wave
      for (let layerIndex = 0; layerIndex < WAVES.length; layerIndex++) {
        if (layerIndex === 1) {
          drawLighthouse(ctx, width, height, elapsedTime, isDark, reduceMotion, fg, surface);
        }
        if (layerIndex === 2) {
          drawRipples(ctx, ripples, fg);
          drawSailboat(ctx, boatX, boatY + rockBob, boatTilt + rockTilt, wind, fg, surface);
        }

        const wave = WAVES[layerIndex];
        ctx.save();
        ctx.strokeStyle = fg;
        ctx.globalAlpha = wave.alpha;
        ctx.lineWidth = wave.lineWidth;
        ctx.beginPath();

        for (let x = 0; x <= width + step; x += step) {
          const y = sampleWaveY(wave, x, height, waveTime, windMag);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      }
    }

    function tick(timestamp: number) {
      if (lastTimestamp === null) {
        lastTimestamp = timestamp;
      }
      const rawDt = (timestamp - lastTimestamp) / 1000;
      lastTimestamp = timestamp;
      const dt = Math.min(Math.max(rawDt, 0), 0.05);

      elapsedTime += dt;
      renderFrame(dt);

      if (isInView && isTabVisible && !reduceMotion) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function startLoop() {
      if (reduceMotion) {
        renderFrame(0);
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

    function handlePointerMove(event: PointerEvent) {
      if (reduceMotion || event.pointerType === "touch") return;
      const rect = canvas!.getBoundingClientRect();
      const x = event.clientX - rect.left;
      if (lastPointerX !== null) {
        const dx = x - lastPointerX;
        wind = Math.max(-1, Math.min(1, wind + dx * 0.001));
      }
      lastPointerX = x;
    }

    function handlePointerLeave() {
      lastPointerX = null;
    }

    function handlePointerDown(event: PointerEvent) {
      if (reduceMotion) return;
      const rect = canvas!.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = Math.max(height * 0.58, event.clientY - rect.top);

      ripples.push({ x, y, age: 0, duration: 1.1, strength: 1 });
      if (ripples.length > 6) ripples.shift();

      const baseBoatX = Math.max(width * 0.32, width * 0.48) + boatDrift;
      const dist = Math.abs(x - baseBoatX);
      const proximity = Math.max(0.25, 1 - dist / Math.max(180, width * 0.5));
      const direction = x >= baseBoatX ? -1 : 1;

      rockTiltVelocity += direction * 2.1 * proximity;
      rockBobVelocity += 16 * proximity;
      playTick("tick");
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (reduceMotion) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        wind = Math.min(1, wind + 0.35);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        wind = Math.max(-1, wind - 0.35);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        wind = wind >= 0 ? Math.min(1, wind + 0.3) : Math.max(-1, wind - 0.3);
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        wind *= 0.4;
      }
    }

    syncSize();
    renderFrame(0);

    const resizeObserver = new ResizeObserver(() => {
      syncSize();
      renderFrame(0);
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
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", handlePointerLeave);
    canvas.addEventListener("pointerdown", handlePointerDown);
    canvas.addEventListener("keydown", handleKeyDown);
    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
      canvas.removeEventListener("pointerdown", handlePointerDown);
      canvas.removeEventListener("keydown", handleKeyDown);
    };
  }, [resolvedTheme, reduceMotion]);

  return (
    <div
      ref={containerRef}
      className="section-rule relative h-[160px] w-full overflow-hidden bg-(--surface) sm:h-[220px]"
    >
      <JunctionMarkers position="both" />
      <canvas
        ref={canvasRef}
        tabIndex={0}
        role="img"
        aria-label="Interactive sailboat on open sea. Move pointer or use arrow keys to control wind, or click to create ripples."
        className="block size-full cursor-crosshair touch-pan-y focus-visible:-outline-offset-2"
      />
    </div>
  );
}
