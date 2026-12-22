"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import { ArrowUpRight, Copy, CornerDownLeft, Monitor, Moon, Search, Sun, Volume2, VolumeX, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import { useRef, useState, type RefObject } from "react";

import { Button } from "@/components/ui/button";
import { copyEmail, openEmail } from "@/features/portfolio/lib/email-client";
import { playTick, useSound } from "@/features/portfolio/lib/sound";

type CommandLink = { label: string; href: string };
export type CommandMenuProps = { sections: readonly CommandLink[]; links: readonly CommandLink[]; email?: string };
type DialogProps = CommandMenuProps & { open: boolean; onOpenChange: (open: boolean) => void; trigger: RefObject<HTMLButtonElement | null> };

const itemClass = "flex min-h-9 cursor-pointer items-center gap-3 px-3 py-2 text-sm text-muted-foreground data-[selected=true]:bg-muted data-[selected=true]:text-foreground";
const groupClass = "[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-muted-foreground";

export default function CommandMenu({ sections, links, email, open, onOpenChange: setOpen, trigger }: DialogProps) {
  const [feedback, setFeedback] = useState("");
  const nextLocation = useRef<string | null>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const { enabled: soundEnabled, toggle: toggleSound } = useSound();
  const reduceMotion = useReducedMotion();

  function navigate(href: string) {
    playTick("tick");
    nextLocation.current = href;
    setOpen(false);
  }

  function followSelection(event: Event) {
    const href = nextLocation.current;
    event.preventDefault();
    if (!href) {
      trigger.current?.focus();
      return;
    }
    nextLocation.current = null;
    if (window.location.pathname === "/" && href.startsWith("/#")) {
      const hash = href.slice(1);
      const section = document.getElementById(hash.slice(1));
      if (section) {
        window.history.pushState(null, "", hash);
        section.focus({ preventScroll: true });
        section.scrollIntoView();
        return;
      }
    }
    window.location.assign(href);
  }

  async function copy(encoded: string) {
    setOpen(false);
    try {
      await copyEmail(encoded);
      playTick("confirm");
      setFeedback("Email copied.");
      setTimeout(() => setFeedback(""), 2200);
    } catch {
      setFeedback("Could not copy email.");
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-zinc-950/55" />
        <Dialog.Content asChild onCloseAutoFocus={followSelection}>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.14 }}
            className="fixed top-[min(14dvh,7rem)] left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 border border-input bg-background text-foreground"
          >
          <Dialog.Title className="sr-only">Search portfolio</Dialog.Title>
          <Dialog.Description className="sr-only">Jump to a section, open a link, or choose a theme.</Dialog.Description>
          <Command label="Portfolio commands" loop>
            <div className="flex min-h-12 items-center gap-2 border-b border-border px-3">
              <Search aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              <Command.Input placeholder="Search sections and actions" className="h-9 min-w-0 flex-1 bg-transparent px-2 text-base placeholder:text-muted-foreground focus-visible:-outline-offset-2 sm:text-sm" />
              <Dialog.Close asChild>
                <Button type="button" variant="outline" size="icon" className="size-7" aria-label="Close search"><X aria-hidden="true" className="size-4" /></Button>
              </Dialog.Close>
            </div>
            <Command.List className="max-h-[min(21rem,65dvh)] overflow-y-auto p-1">
              <Command.Empty className="p-3 text-sm text-muted-foreground">No matching commands.</Command.Empty>
              <Command.Group heading="Sections" className={groupClass}>
                {sections.map(({ label, href }) => (
                  <Command.Item key={href} value={label} className={itemClass} onSelect={() => navigate(href)}>
                    <CornerDownLeft aria-hidden="true" className="size-4 shrink-0" /> {label}
                  </Command.Item>
                ))}
              </Command.Group>
              {(links.length > 0 || email) && (
                <Command.Group heading="Links" className={groupClass}>
                  {links.map(({ label, href }) => (
                    <Command.Item key={label} value={label} className={itemClass} onSelect={() => navigate(href)}>
                      <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" /> {label}
                    </Command.Item>
                  ))}
                  {email && (
                    <>
                      <Command.Item className={itemClass} onSelect={() => { openEmail(email); setOpen(false); }}>
                        <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" /> Email me
                      </Command.Item>
                      <Command.Item className={itemClass} onSelect={() => void copy(email)}>
                        <Copy aria-hidden="true" className="size-4 shrink-0" /> Copy email address
                      </Command.Item>
                    </>
                  )}
                </Command.Group>
              )}
              <Command.Group heading="Preferences" className={groupClass}>
                <Command.Item
                  className={itemClass}
                  onSelect={() => {
                    playTick("toggle");
                    setTheme(resolvedTheme === "dark" ? "light" : "dark");
                    setOpen(false);
                  }}
                >
                  {resolvedTheme === "dark" ? <Sun aria-hidden="true" className="size-4 shrink-0" /> : <Moon aria-hidden="true" className="size-4 shrink-0" />}
                  Toggle theme ({resolvedTheme === "dark" ? "Light" : "Dark"})
                </Command.Item>
                <Command.Item
                  className={itemClass}
                  onSelect={() => {
                    const next = toggleSound();
                    setFeedback(next ? "Sound effects enabled." : "Sound effects muted.");
                    setTimeout(() => setFeedback(""), 1800);
                    setOpen(false);
                  }}
                >
                  {soundEnabled ? <VolumeX aria-hidden="true" className="size-4 shrink-0" /> : <Volume2 aria-hidden="true" className="size-4 shrink-0" />}
                  {soundEnabled ? "Mute sound effects" : "Unmute sound effects"}
                </Command.Item>
                <Command.Item className={itemClass} onSelect={() => { playTick("toggle"); setTheme("light"); setOpen(false); }}>
                  <Sun aria-hidden="true" className="size-4 shrink-0" /> Light theme
                </Command.Item>
                <Command.Item className={itemClass} onSelect={() => { playTick("toggle"); setTheme("dark"); setOpen(false); }}>
                  <Moon aria-hidden="true" className="size-4 shrink-0" /> Dark theme
                </Command.Item>
                <Command.Item className={itemClass} onSelect={() => { playTick("toggle"); setTheme("system"); setOpen(false); }}>
                  <Monitor aria-hidden="true" className="size-4 shrink-0" /> System theme
                </Command.Item>
              </Command.Group>
            </Command.List>
          </Command>
          </motion.div>
        </Dialog.Content>
      </Dialog.Portal>
      <span role="status" className="fixed right-3 bottom-3 z-30 border border-border bg-background px-3 py-2 text-xs empty:sr-only">{feedback}</span>
    </Dialog.Root>
  );
}
