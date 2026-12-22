"use client";

import { Check, Copy, Mail } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { copyEmail, openEmail } from "@/features/portfolio/lib/email-client";
import { playTick } from "@/features/portfolio/lib/sound";

export function EmailActions({ encoded, compact }: { encoded: string; compact?: boolean }) {
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function copy() {
    try {
      await copyEmail(encoded);
      playTick("confirm");
      setCopied(true);
      setFeedback("Email copied.");
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setCopied(false);
        setFeedback("");
      }, 2000);
    } catch {
      setFeedback("Could not copy email.");
    }
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      {compact ? (
        <button
          type="button"
          className="cursor-pointer underline-offset-4 hover:underline"
          onClick={() => {
            playTick("tick");
            openEmail(encoded);
          }}
        >
          Email me
        </button>
      ) : (
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            playTick("tick");
            openEmail(encoded);
          }}
        >
          <Mail aria-hidden="true" className="size-4" /> Email
        </Button>
      )}
      <Button
        type="button"
        aria-label={copied ? "Email address copied" : "Copy email address"}
        variant="outline"
        size="icon"
        className={compact ? "size-7" : undefined}
        onClick={copy}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? "check" : "copy"}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.14 }}
            className="grid place-items-center"
          >
            {copied ? (
              <Check aria-hidden="true" className={`${compact ? "size-3.5" : "size-4"} text-emerald-600 dark:text-emerald-400`} />
            ) : (
              <Copy aria-hidden="true" className={compact ? "size-3.5" : "size-4"} />
            )}
          </motion.span>
        </AnimatePresence>
      </Button>
      <span role="status" className="text-xs text-muted-foreground empty:sr-only">{feedback}</span>
    </span>
  );
}
