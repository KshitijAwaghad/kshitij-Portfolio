import { CalendarDays, FileText } from "lucide-react";

import { Panel } from "@/components/layout/panel";
import { Button } from "@/components/ui/button";
import { encodedEmail, links } from "@/features/portfolio/data/links";
import { profile } from "@/features/portfolio/data/profile";

import { EmailActions } from "./email-actions";
import { VCardButton } from "./vcard-button";

export function Contact() {
  return (
    <Panel id="contact" title="Contact">
      <div className="panel-padding space-y-3 py-5 text-sm">
        <p>{profile.contactMessage}</p>
        <div className="flex flex-wrap items-center gap-2">
          {encodedEmail && <EmailActions encoded={encodedEmail} />}
          {links.booking && (
            <Button asChild variant="outline">
              <a href={links.booking}><CalendarDays aria-hidden="true" className="size-4" /> Book a call</a>
            </Button>
          )}
          {links.resume && (
            <Button asChild variant="outline">
              <a href={links.resume}><FileText aria-hidden="true" className="size-4" /> Résumé</a>
            </Button>
          )}
          <VCardButton card={{
            name: profile.name,
            givenName: profile.givenName,
            familyName: profile.familyName,
            jobTitle: profile.role,
            city: profile.city,
            website: links.website,
            email: encodedEmail,
          }} />
        </div>
        {!encodedEmail && !links.booking && <p className="text-muted-foreground">TODO · Add contact details.</p>}
      </div>
    </Panel>
  );
}
