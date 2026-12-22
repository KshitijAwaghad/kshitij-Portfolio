import { ArrowUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { socialLinks } from "@/features/portfolio/data/links";

export function Footer() {
  return (
    <footer className="section-rule panel-padding flex min-h-16 items-center justify-between gap-3 py-3">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
        <p>
          Inspired by{" "}
          <a href="https://github.com/ncdai/chanhdai.com" className="underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-current">
            chanhdai.com
          </a>
        </p>
        <a href="/llms.txt" className="font-mono underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-current">llms.txt</a>
        {socialLinks.map(({ name, href }) => (
          <a key={name} href={href} className="underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-current">{name}</a>
        ))}
      </div>
      <Button asChild variant="outline" size="icon">
        <a href="#top" aria-label="Scroll to top">
          <ArrowUp aria-hidden="true" className="size-4" />
        </a>
      </Button>
    </footer>
  );
}
