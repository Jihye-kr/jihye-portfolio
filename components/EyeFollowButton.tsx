"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { contact } from "@/content/contact";
import { CornerMarks } from "./CornerMarks";

export function EyeFollowButton() {
  const t = useTranslations("Contact");
  const [copied, setCopied] = useState(false);
  const pupilRefs = useRef<[HTMLSpanElement | null, HTMLSpanElement | null]>([null, null]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      for (const el of pupilRefs.current) {
        const socket = el?.parentElement;
        if (!el || !socket) continue;
        const r = socket.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const angle = Math.atan2(e.clientY - cy, e.clientX - cx);
        const dist = Math.min(Math.hypot(e.clientX - cx, e.clientY - cy) / 14, r.width * 0.24);
        el.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px)`;
      }
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const handleClick = () => {
    navigator.clipboard?.writeText(contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="relative flex items-center gap-4 self-start bg-accent px-7 py-4 text-[19px] text-bg transition-colors hover:bg-accent-700 active:bg-accent-600"
    >
      <CornerMarks />
      <span className="flex gap-2">
        {[0, 1].map((i) => (
          <span key={i} className="grid h-[26px] w-[26px] place-items-center rounded-full bg-bg">
            <span
              ref={(el) => {
                pupilRefs.current[i] = el;
              }}
              className="h-2.5 w-2.5 rounded-full bg-accent-900 transition-transform duration-[80ms] ease-linear"
            />
          </span>
        ))}
      </span>
      {copied ? t("copiedLabel") : t("copyLabel")}
    </button>
  );
}
