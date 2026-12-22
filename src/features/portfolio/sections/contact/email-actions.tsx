"use client";

import { Copy, Mail } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { copyEmail, openEmail } from "@/features/portfolio/lib/email-client";

export function EmailActions({ encoded, compact }: { encoded: string; compact?: boolean }) {
  const [feedback, setFeedback] = useState("");

  async function copy() {
    try {
      await copyEmail(encoded);
      setFeedback("Email copied.");
    } catch {
      setFeedback("Could not copy email.");
    }
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      {compact ? (
        <button type="button" className="cursor-pointer underline-offset-4 hover:underline" onClick={() => openEmail(encoded)}>Email me</button>
      ) : (
        <Button type="button" variant="outline" onClick={() => openEmail(encoded)}>
          <Mail aria-hidden="true" className="size-4" /> Email
        </Button>
      )}
      <Button type="button" aria-label="Copy email address" variant="outline" size="icon" className={compact ? "size-7" : undefined} onClick={copy}>
        <Copy aria-hidden="true" className={compact ? "size-3.5" : "size-4"} />
      </Button>
      <span role="status" className="text-xs text-muted-foreground empty:sr-only">{feedback}</span>
    </span>
  );
}
