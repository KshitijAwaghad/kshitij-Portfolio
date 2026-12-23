"use client";

import { Printer } from "lucide-react";

import { Button } from "@/components/ui/button";
import { playTick } from "@/features/portfolio/lib/sound";

export function PrintResumeButton() {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={() => {
        playTick("tick");
        window.print();
      }}
    >
      <Printer aria-hidden="true" className="size-4" />
      Print / Save PDF
    </Button>
  );
}
