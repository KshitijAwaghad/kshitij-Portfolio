import { BadgeCheck, Plus } from "lucide-react";
import Image from "next/image";

import { profile } from "@/features/portfolio/data/profile";

import { RoleLine } from "./role-line";

export function Hero() {
  return (
    <section className="section-rule panel-padding flex items-center gap-3 py-8 sm:gap-6 sm:py-10" aria-labelledby="profile-heading">
      <div className="relative grid size-16 shrink-0 place-items-center border border-border bg-muted font-mono text-xl font-semibold tracking-tight text-muted-foreground sm:size-24 sm:text-3xl">
        {profile.avatar ? (
          <Image {...profile.avatar} alt={profile.avatar.alt} sizes="(min-width: 640px) 96px, 64px" className="size-full object-cover" />
        ) : (
          <span aria-hidden="true">{profile.monogram}</span>
        )}
        {profile.interest && (
          <details className="group/interest absolute right-0 bottom-0 z-10 motion-reduce:hidden">
            <summary aria-label="Personal interest" className="grid size-6 cursor-pointer list-none place-items-center border-t border-l border-input bg-background hover:bg-accent [&::-webkit-details-marker]:hidden">
              <Plus aria-hidden="true" className="size-3.5 group-open/interest:rotate-45" />
            </summary>
            <div className="absolute top-full -left-10 mt-2 w-48 space-y-1 border border-input bg-background px-3 py-2 font-mono text-xs font-normal tracking-normal text-foreground">
              <p className="font-semibold">{profile.interest.name}</p>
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
    </section>
  );
}
