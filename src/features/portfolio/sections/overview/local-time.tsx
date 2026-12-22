"use client";

import { useEffect, useState } from "react";

export function LocalTime({ zone, label }: { zone: string; label: string }) {
  const [time, setTime] = useState<string>();

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-IN", { timeZone: zone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
    let timer: number;
    function update() {
      setTime(formatter.format());
      timer = window.setTimeout(update, 60000 - (Date.now() % 60000));
    }
    update();
    return () => window.clearTimeout(timer);
  }, [zone]);

  return <span className="whitespace-nowrap tabular-nums">{time ?? "––:––"} {label}</span>;
}
