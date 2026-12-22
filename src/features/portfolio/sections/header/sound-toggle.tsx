"use client";

import { Volume2, VolumeX } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { Button } from "@/components/ui/button";
import { useSound } from "@/features/portfolio/lib/sound";

export function SoundToggle() {
  const { enabled, toggle } = useSound();
  const reduceMotion = useReducedMotion();

  return (
    <Button
      type="button"
      aria-label={enabled ? "Mute sound effects" : "Unmute sound effects"}
      aria-pressed={enabled}
      title={enabled ? "Sound effects: On" : "Sound effects: Off"}
      variant="outline"
      size="icon"
      onClick={toggle}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={enabled ? "on" : "off"}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.12 }}
          className="grid place-items-center"
        >
          {enabled ? <Volume2 aria-hidden="true" className="size-4" /> : <VolumeX aria-hidden="true" className="size-4 text-muted-foreground" />}
        </motion.span>
      </AnimatePresence>
    </Button>
  );
}
