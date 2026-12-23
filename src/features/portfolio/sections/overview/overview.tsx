import { ArrowUpRight, BriefcaseBusiness, Clock3, FileText, Globe, Laptop, MapPin, UserRound } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { IconSquare } from "@/components/layout/icon-square";
import { Panel } from "@/components/layout/panel";
import { encodedEmail, links } from "@/features/portfolio/data/links";
import { profile } from "@/features/portfolio/data/profile";

import { EmailActions } from "../contact/email-actions";
import { LocalTime } from "./local-time";

function EnvelopeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4 overflow-visible"
      aria-hidden="true"
    >
      <rect x="3" y="6" width="18" height="13" rx="2" />
      <path d="M3 7l9 6 9-6" className="envelope-flap" />
    </svg>
  );
}

const overviewLink = "underline decoration-border underline-offset-4 hover:decoration-current";

const overviewItems: { label: string; value: ReactNode; icon: ReactNode }[] = [
  {
    label: "Role",
    value: profile.role,
    icon: <Laptop className="icon-laptop size-4" strokeWidth={1.5} />,
  },
  {
    label: "Location",
    value: `${profile.city} · ${profile.workPreference}`,
    icon: <MapPin className="icon-pin size-4" strokeWidth={1.5} />,
  },
  {
    label: "Local time",
    value: <LocalTime zone={profile.timeZone} label={profile.timeZoneLabel} />,
    icon: <Clock3 className="icon-clock size-4" strokeWidth={1.5} />,
  },
  {
    label: "Email",
    value: encodedEmail && <EmailActions encoded={encodedEmail} compact />,
    icon: <EnvelopeIcon />,
  },
  {
    label: "Website",
    value: links.website && <a href={links.website} className={overviewLink}>{new URL(links.website).host}</a>,
    icon: <Globe className="icon-clock size-4" strokeWidth={1.5} />,
  },
  {
    label: "Pronouns",
    value: profile.pronouns,
    icon: <UserRound className="icon-page size-4" strokeWidth={1.5} />,
  },
  {
    label: "Availability",
    value: profile.availability,
    icon: <BriefcaseBusiness className="icon-briefcase size-4" strokeWidth={1.5} />,
  },
  {
    label: "Resume",
    value: links.resume && (
      <Link href={links.resume} className={`inline-flex items-center gap-1 ${overviewLink}`}>
        View resume <ArrowUpRight aria-hidden="true" className="size-3.5 text-muted-foreground" />
      </Link>
    ),
    icon: <FileText className="icon-page size-4" strokeWidth={1.5} />,
  },
].filter(({ value }) => Boolean(value));

export function Overview() {
  return (
    <Panel id="overview" title="Overview" hideTitle>
      <dl className="grid border-border sm:grid-cols-2 sm:gap-px sm:bg-border">
        {overviewItems.map(({ label, value, icon }) => (
          <div
            key={label}
            className="group/tile panel-padding relative bg-(--surface) py-3 transition-colors duration-200 hover:bg-muted/35 max-sm:border-b max-sm:border-border max-sm:last:border-b-0"
          >
            <dt className="pl-11 font-mono text-xs text-muted-foreground">
              <IconSquare className="absolute top-3 left-(--panel-padding)">
                {icon}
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
