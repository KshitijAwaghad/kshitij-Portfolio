import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

export function Article({ title, meta, back, children }: {
  title: string;
  meta?: string;
  back: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <article className="section-rule">
      <header className="panel-padding border-b border-border py-5 sm:py-6">
        <Link href={back.href} className="mb-4 inline-flex min-h-7 items-center gap-2 text-sm text-muted-foreground underline-offset-4 hover:underline">
          <ArrowLeft aria-hidden="true" className="size-4" /> {back.label}
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight wrap-break-word sm:text-4xl">{title}</h1>
        {meta && <p className="mt-2 font-mono text-xs text-muted-foreground">{meta}</p>}
      </header>
      <div className="panel-padding py-5 sm:py-6">{children}</div>
    </article>
  );
}
