"use client";

import { ContactRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import { decodeEmail } from "@/features/portfolio/lib/email-client";

export type ContactCard = {
  name: string;
  givenName: string;
  familyName: string;
  jobTitle: string;
  city: string;
  website?: string;
  email?: string;
};

function escapeField(value: string) {
  return value.replace(/[\\;,]/g, "\\$&").replace(/\r\n?|\n/g, "\\n");
}

export function VCardButton({ card }: { card: ContactCard }) {
  function download() {
    const lines = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${escapeField(card.name)}`,
      `N:${escapeField(card.familyName)};${escapeField(card.givenName)};;;`,
      `TITLE:${escapeField(card.jobTitle)}`,
      `ADR;TYPE=WORK:;;;${escapeField(card.city)};;;`,
      card.website && `URL:${escapeField(card.website)}`,
      card.email && `EMAIL;TYPE=INTERNET:${escapeField(decodeEmail(card.email))}`,
      "END:VCARD",
      "",
    ].filter((line) => line !== undefined);
    const url = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/vcard;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `${card.givenName}-${card.familyName}.vcf`.toLowerCase();
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <Button type="button" variant="outline" onClick={download}>
      <ContactRound aria-hidden="true" className="size-4" /> vCard
    </Button>
  );
}
