import { Panel } from "@/components/layout/panel";
import { profile } from "@/features/portfolio/data/profile";

export function About() {
  return (
    <Panel id="about" title="About">
      <div className="panel-padding space-y-3 py-5 text-sm leading-relaxed">
        {profile.about.length ? profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>) : (
          <p className="text-muted-foreground">TODO · Add a short bio.</p>
        )}
      </div>
    </Panel>
  );
}
