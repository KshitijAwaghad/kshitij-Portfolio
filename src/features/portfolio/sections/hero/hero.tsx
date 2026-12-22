import { BadgeCheck, Plus } from "lucide-react";
import Image from "next/image";

import { JunctionMarkers } from "@/components/layout/junction-markers";
import { profile } from "@/features/portfolio/data/profile";

import { HeroBanner } from "./hero-banner";
import { RoleLine } from "./role-line";

export function Hero() {
  return (
    <section className="section-rule relative" aria-labelledby="profile-heading">
      <HeroBanner monogram={profile.monogram} />
      <div className="panel-padding relative flex items-center gap-3 py-8 sm:gap-6 sm:py-10">
        <JunctionMarkers position="bottom" />
        <div className="relative grid size-16 shrink-0 place-items-center border border-border bg-muted font-mono text-xl font-semibold tracking-tight text-muted-foreground sm:size-24 sm:text-3xl">
          {profile.avatar ? (
            <Image {...profile.avatar} alt={profile.avatar.alt} sizes="(min-width: 640px) 96px, 64px" className="size-full object-cover" priority />
          ) : (
            <span aria-hidden="true">{profile.monogram}</span>
          )}
          {profile.interest && (
            <details className="group/interest absolute right-0 bottom-0 z-10">
              <summary
                aria-label={`Personal interest: ${profile.interest.name}`}
                className="grid size-6 cursor-pointer list-none place-items-center border-t border-l border-input bg-background transition-colors hover:bg-accent [&::-webkit-details-marker]:hidden"
              >
                <Plus aria-hidden="true" className="size-3.5 transition-transform duration-200 group-open/interest:rotate-45 motion-reduce:transition-none" />
              </summary>
              <div className="absolute top-full left-0 z-20 mt-2 w-56 space-y-1 border border-input bg-background px-3 py-2 font-mono text-xs font-normal tracking-normal text-foreground shadow-sm sm:-left-6">
                <p className="flex items-center gap-1.5 font-semibold">
                  <span aria-hidden="true" className="inline-block size-1.5 bg-emerald-500" />
                  {profile.interest.name}
                </p>
                {profile.interest.note && <p className="text-muted-foreground">{profile.interest.note}</p>}
              </div>
            </details>
          )}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 sm:gap-3">
            <h1 id="profile-heading" className="text-[clamp(1.625rem,5.75vw,3rem)] leading-[1.08] font-semibold tracking-[-0.055em]">
              {profile.name}
            </h1>
            <BadgeCheck aria-hidden="true" className="size-4 shrink-0 text-muted-foreground sm:size-5" />
          </div>
          <RoleLine phrases={profile.taglines} />
        </div>
      </div>
    </section>
  );
}
