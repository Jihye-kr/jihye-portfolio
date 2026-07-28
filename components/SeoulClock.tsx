"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Seoul",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

export function SeoulClock() {
  const t = useTranslations("Nav");
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  if (!time) return null;

  return <span className="font-mono text-[12.5px] text-accent-600">{t("seoulTime", { time })}</span>;
}
