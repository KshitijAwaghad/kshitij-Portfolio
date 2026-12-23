"use client";

import { useEffect, useState } from "react";

export function LocalTime({
  zone,
  label,
  hour12 = false,
  showLabel = true,
}: {
  zone: string;
  label: string;
  hour12?: boolean;
  showLabel?: boolean;
}) {
  const [time, setTime] = useState<string>();

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat(hour12 ? "en-US" : "en-IN", {
      timeZone: zone,
      hour: hour12 ? "numeric" : "2-digit",
      minute: "2-digit",
      ...(hour12 ? { hour12: true } : { hourCycle: "h23" }),
    });
    let timer: number;
    function update() {
      setTime(formatter.format());
      timer = window.setTimeout(update, 60000 - (Date.now() % 60000));
    }
    update();
    return () => window.clearTimeout(timer);
  }, [zone, hour12]);

  return (
    <span className="whitespace-nowrap tabular-nums">
      {time ?? "––:––"}
      {showLabel ? ` ${label}` : null}
    </span>
  );
}
