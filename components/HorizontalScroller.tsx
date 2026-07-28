"use client";

import { useRef } from "react";
import type { ScrollerScreen } from "@/content/projects";
import { CornerMarks } from "./CornerMarks";
import { ImageSlot } from "./ImageSlot";

export function HorizontalScroller({ screens, locale }: { screens: ScrollerScreen[]; locale: "ko" | "en" }) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ startX: number; startScroll: number } | null>(null);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    drag.current = { startX: e.clientX, startScroll: el.scrollLeft };
    el.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || !drag.current) return;
    el.scrollLeft = drag.current.startScroll - (e.clientX - drag.current.startX);
  };

  const onPointerUp = () => {
    drag.current = null;
  };

  return (
    <div
      ref={ref}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
      className="flex cursor-grab gap-5 overflow-x-auto px-5 sm:px-8 md:px-20 pb-2 [scroll-snap-type:x_mandatory] active:cursor-grabbing"
    >
      {screens.map((screen) => (
        <div key={screen.image} className="relative h-[440px] w-[340px] flex-none [scroll-snap-align:start]">
          <CornerMarks />
          <ImageSlot src={screen.image} alt={screen.label[locale]} label={screen.label[locale]} className="h-full w-full" />
        </div>
      ))}
    </div>
  );
}
