import { BriefcaseBusiness, Clock3, Globe, Laptop, Mail, MapPin, UserRound } from "lucide-react";
import type { ReactNode } from "react";

import { IconSquare } from "@/components/layout/icon-square";
import { Panel } from "@/components/layout/panel";
import { encodedEmail, links } from "@/features/portfolio/data/links";
import { profile } from "@/features/portfolio/data/profile";

import { EmailActions } from "../contact/email-actions";
import { LocalTime } from "./local-time";

const overviewLink = "underline decoration-border underline-offset-4 hover:decoration-current";
const overviewItems = [
  { label: "Role", value: profile.role, icon: Laptop },
  { label: "Location", value: `${profile.city} · ${profile.workPreference}`, icon: MapPin },
  { label: "Local time", value: <LocalTime zone={profile.timeZone} label={profile.timeZoneLabel} />, icon: Clock3 },
  { label: "Email", value: encodedEmail && <EmailActions encoded={encodedEmail} compact />, icon: Mail },
  { label: "Website", value: links.website && <a href={links.website} className={overviewLink}>{new URL(links.website).host}</a>, icon: Globe },
  { label: "Pronouns", value: profile.pronouns, icon: UserRound },
  { label: "Availability", value: profile.availability, icon: BriefcaseBusiness },
].filter(({ value }) => Boolean(value)) satisfies { label: string; value: ReactNode; icon: typeof Laptop }[];

export function Overview() {
  return (
    <Panel id="overview" title="Overview" hideTitle>
      <dl className="grid border-border sm:grid-cols-2 sm:gap-px sm:bg-border">
        {overviewItems.map(({ label, value, icon: Icon }) => (
          <div key={label} className="panel-padding relative bg-(--surface) py-3 max-sm:border-b max-sm:border-border max-sm:last:border-b-0">
            <dt className="pl-11 font-mono text-xs text-muted-foreground">
              <IconSquare className="absolute top-3 left-(--panel-padding)">
                <Icon className="size-4" strokeWidth={1.5} />
              </IconSquare>
              {label}
            </dt>
            <dd className="mt-0.5 pl-11 text-sm leading-5 wrap-break-word">{value}</dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
}
