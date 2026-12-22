"use client";

import { Search } from "lucide-react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { playTick } from "@/features/portfolio/lib/sound";

import type { CommandMenuProps } from "./command-menu";

const CommandMenu = lazy(() => import("./command-menu"));

export function CommandTrigger(props: CommandMenuProps) {
  const [enabled, setEnabled] = useState(false);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  function showMenu() {
    playTick("tick");
    setEnabled(true);
    setOpen(true);
  }

  useEffect(() => {
    function onShortcut(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey) return;
      event.preventDefault();
      if (event.repeat) return;

      playTick("tick");
      setEnabled(true);
      setOpen((current) => !current);
    }

    window.addEventListener("keydown", onShortcut);
    return () => window.removeEventListener("keydown", onShortcut);
  }, []);

  return (
    <>
      <Button
        ref={trigger}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label="Search portfolio"
        aria-keyshortcuts="Meta+K Control+K"
        variant="outline"
        className="gap-2 max-sm:size-9 max-sm:p-0"
        onClick={showMenu}
      >
        <Search aria-hidden="true" className="size-4" />
        <span className="hidden text-xs text-muted-foreground sm:inline">Search</span>
        <kbd aria-hidden="true" className="hidden border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] leading-none text-muted-foreground sm:inline-block">⌘K</kbd>
      </Button>
      {enabled && (
        <Suspense>
          <CommandMenu {...props} open={open} onOpenChange={setOpen} trigger={trigger} />
        </Suspense>
      )}
    </>
  );
}
