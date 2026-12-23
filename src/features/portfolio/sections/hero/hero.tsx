import { Plus } from "lucide-react";
import Image from "next/image";

import { JunctionMarkers } from "@/components/layout/junction-markers";
import { profile } from "@/features/portfolio/data/profile";

import { HeroBanner } from "./hero-banner";
import { RoleLine } from "./role-line";

export function Hero() {
  return (
    <section className="section-rule relative" aria-labelledby="profile-heading">
      <HeroBanner />
      <div className="relative flex items-stretch">
        <JunctionMarkers position="bottom" />

        {/* Left avatar cell (circular avatar with crisp ring + vertical hairline divider) */}
        <div className="relative flex shrink-0 items-center justify-center border-r border-border p-1.5 sm:p-2">
          <div className="relative size-24 overflow-hidden rounded-full border border-control-border bg-background sm:size-36">
            {profile.avatar ? (
              <Image
                {...profile.avatar}
                alt={profile.avatar.alt}
                sizes="(min-width: 640px) 144px, 96px"
                className="size-full object-cover"
                priority
              />
            ) : (
              <span
                aria-hidden="true"
                className="grid size-full place-items-center font-mono text-xl font-semibold tracking-tight text-muted-foreground sm:text-3xl"
              >
                {profile.monogram}
              </span>
            )}
          </div>

          {profile.interest && (
            <details className="group/interest absolute right-1.5 bottom-1.5 z-10 sm:right-2 sm:bottom-2">
              <summary
                aria-label={`Personal interest: ${profile.interest.name}`}
                className="grid size-6 cursor-pointer list-none place-items-center rounded-full border border-input bg-background transition-colors hover:bg-accent [&::-webkit-details-marker]:hidden"
              >
                <Plus aria-hidden="true" className="size-3.5 transition-transform duration-200 group-open/interest:rotate-45 motion-reduce:transition-none" />
              </summary>
              <div className="absolute top-full left-0 z-20 mt-2 w-56 space-y-1 border border-input bg-background px-3 py-2 font-mono text-xs font-normal tracking-normal text-foreground shadow-sm">
                <p className="flex items-center gap-1.5 font-semibold">
                  <span aria-hidden="true" className="inline-block size-1.5 bg-(--verified)" />
                  {profile.interest.name}
                </p>
                {profile.interest.note && <p className="text-muted-foreground">{profile.interest.note}</p>}
              </div>
            </details>
          )}
        </div>

        {/* Right stacked grid rows matching prathadox.com */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex flex-1 items-end px-3 pb-1 sm:px-4">
            <p aria-hidden="true" className="select-none font-mono text-[10px] text-muted-foreground/50 sm:text-xs">
              <span className="dark:hidden">text-3xl text-zinc-950 font-medium</span>
              <span className="hidden dark:inline">text-3xl text-zinc-50 font-medium</span>
            </p>
          </div>

          <div className="flex items-center gap-2 border-y border-border px-3 py-1.5 sm:gap-2.5 sm:px-4 sm:py-2">
            <h1 id="profile-heading" className="truncate text-[clamp(1.375rem,4.5vw,2rem)] leading-tight font-medium tracking-[-0.03em] text-foreground">
              {profile.name}
            </h1>
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="size-4 shrink-0 text-(--verified) sm:size-5"
            >
              <path
                fill="currentColor"
                d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"
              />
              <path
                fill="none"
                stroke="var(--surface)"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m9 12 2 2 4-4"
              />
            </svg>
          </div>

          <div className="px-3 py-2 sm:px-4 sm:py-2.5">
            <RoleLine phrases={profile.taglines} />
          </div>
        </div>
      </div>
    </section>
  );
}
