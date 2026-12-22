import { Panel } from "@/components/layout/panel";
import { stack } from "@/features/portfolio/data/stack";

import { StackLogos } from "./stack-logos";

export function Stack() {
  return (
    <Panel id="stack" title="Stack">
      <div className="panel-padding py-4"><StackLogos tools={stack} /></div>
    </Panel>
  );
}
