"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

const LOCALES = ["ko", "en"] as const;

export function LocaleToggle() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="flex border border-divider font-mono text-[12px]">
      {LOCALES.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => router.replace(pathname, { locale: l })}
          className={`px-[9px] py-1 ${locale === l ? "bg-accent text-bg" : ""}`}
        >
          {l === "ko" ? "KR" : "EN"}
        </button>
      ))}
    </div>
  );
}
