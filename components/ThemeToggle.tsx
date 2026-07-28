"use client";

import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const t = useTranslations("Nav");
  const [blowing, setBlowing] = useState(false);
  const [mounted, setMounted] = useState(false);

  // next-themes resolves the theme synchronously on the client (via its
  // injected script) before React hydrates, so `resolvedTheme` is already
  // truthy on the client's first render while the server always renders
  // undefined — checking `resolvedTheme` alone causes a hydration mismatch.
  // eslint-disable-next-line react-hooks/set-state-in-effect -- mount gate, not a data sync
  useEffect(() => setMounted(true), []);

  if (!mounted) return <span className="block h-8 w-8" />;

  const isDark = resolvedTheme === "dark";
  const flameOn = isDark && !blowing;
  const label = isDark ? t("themeToLight") : t("themeToDark");

  const toggle = () => {
    if (blowing) return;
    setBlowing(true);
    setTimeout(() => {
      setTheme(isDark ? "light" : "dark");
      setBlowing(false);
    }, 320);
  };

  return (
    <button type="button" onClick={toggle} title={label} aria-label={label} className="block cursor-pointer leading-none">
      <svg
        viewBox="228 18 96 132"
        className="block h-8 w-auto overflow-visible"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M232,135 h86" />
        <path d="M239,135 v-19 q0,-7 7,-7 h58 q7,0 7,7 v19" />
        <path d="M239,115 q9,-7 17,0 q9,7 17,0 q9,-7 17,0 q8,6 15,0" />
        <path d="M266,109 v-21 h9 v21" />
        {flameOn ? (
          <path
            d="M270,56 C280,67 284,74 284,80 C284,88.5 277.5,95 270,95 C262.5,95 256,88.5 256,80 C256,74 260,67 270,56 Z"
            style={{ transformBox: "view-box", transformOrigin: "270px 94px", animation: "flame-flicker 1.5s ease-in-out infinite" }}
          />
        ) : (
          <path d="M270.5,88 v-9" strokeWidth={2.2} opacity={0.55} />
        )}
      </svg>
    </button>
  );
}
