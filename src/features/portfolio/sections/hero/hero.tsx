import { Plus } from "lucide-react";
import Image from "next/image";

import { JunctionMarkers } from "@/components/layout/junction-markers";
import { profile } from "@/features/portfolio/data/profile";

import { HeroBanner } from "./hero-banner";
import { RoleLine } from "./role-line";

export function Hero() {
  return (
    <section className="section-rule relative" aria-labelledby="profile-heading">
      <JunctionMarkers position="both" />
      <div className="relative flex items-stretch">
        {/* Left column: circular avatar matching theme surface & aligned to row height */}
        <div className="relative flex w-[112px] shrink-0 items-center justify-center border-r border-border bg-(--surface) sm:size-[162px]">
          <div className="relative z-10 size-[112px] overflow-hidden rounded-full border border-control-border bg-(--surface) sm:size-full">
            {profile.avatar ? (
              <Image
                {...profile.avatar}
                alt={profile.avatar.alt}
                sizes="(min-width: 640px) 162px, 112px"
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
            <details className="group/interest absolute right-1.5 bottom-1.5 z-20 sm:right-2.5 sm:bottom-2.5">
              <summary
                aria-label={`Personal interest: ${profile.interest.name}`}
                className="grid size-5 cursor-pointer list-none place-items-center rounded-full border border-input bg-background transition-colors hover:bg-accent sm:size-6 [&::-webkit-details-marker]:hidden"
              >
                <Plus aria-hidden="true" className="size-3 transition-transform duration-200 group-open/interest:rotate-45 motion-reduce:transition-none sm:size-3.5" />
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

        {/* Right column: banner spanning top + middle rows with Kshitij + badge, then cycling titles */}
        <div className="flex min-w-0 flex-1 flex-col sm:h-[162px]">
          <HeroBanner>
            <div className="inline-flex items-center gap-2 bg-(--surface)/80 pr-2 sm:gap-2.5">
              <h1 id="profile-heading" className="truncate text-[clamp(1.5rem,4.8vw,2.25rem)] leading-tight font-medium tracking-[-0.03em] text-foreground">
                {profile.givenName}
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
          </HeroBanner>

          {/* Bottom row: smoothly cycles through 3 titles */}
          <div className="px-3 py-2 sm:px-4 sm:py-2.5">
            <RoleLine phrases={profile.taglines} />
          </div>
        </div>
      </div>
    </section>
  );
}
