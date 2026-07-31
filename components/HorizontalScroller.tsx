"use client";

import { useEffect, useRef, useState } from "react";
import type { ScrollerScreen } from "@/content/projects";
import { ImageSlot } from "./ImageSlot";

export function HorizontalScroller({
  screens,
  locale,
  aspect = "375 / 812",
}: {
  screens: ScrollerScreen[];
  locale: "ko" | "en";
  aspect?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ startX: number; startScroll: number } | null>(null);
  const movedRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    drag.current = { startX: e.clientX, startScroll: el.scrollLeft };
    movedRef.current = 0;
    el.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || !drag.current) return;
    const delta = e.clientX - drag.current.startX;
    el.scrollLeft = drag.current.startScroll - delta;
    movedRef.current = Math.abs(delta);
  };

  const onPointerUp = () => {
    drag.current = null;
  };

  const goTo = (i: number) => {
    setActiveIndex(i);
    ref.current?.querySelector<HTMLElement>(`[data-index="${i}"]`)?.scrollIntoView({
      behavior: "smooth",
      inline: "start",
      block: "nearest",
    });
  };

  // setPointerCapture (above) re-targets the resulting click to the container,
  // so tiles can't get their own click handler — hit-test by coordinate instead.
  const onContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (movedRef.current > 5) return;
    const hit = document.elementFromPoint(e.clientX, e.clientY);
    const tile = hit?.closest<HTMLElement>("[data-index]");
    if (tile) goTo(Number(tile.dataset.index));
  };

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const tiles = Array.from(root.querySelectorAll<HTMLElement>("[data-index]"));
    const ratios = new Map<number, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(Number(entry.target.getAttribute("data-index")), entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        // leftmost tile that's at least half visible becomes active
        let leftmost: number | null = null;
        for (const [index, ratio] of ratios) {
          if (ratio >= 0.5 && (leftmost === null || index < leftmost)) leftmost = index;
        }
        if (leftmost !== null) setActiveIndex(leftmost);
      },
      { root, threshold: [0, 0.5, 0.75, 1] }
    );
    tiles.forEach((tile) => observer.observe(tile));
    return () => observer.disconnect();
  }, [screens]);

  const active = screens[activeIndex];

  const description = active && (
    <div key={activeIndex} className="animate-[fade-slide-in_0.35s_ease]">
      <div className="font-mono text-[11px] text-accent-600">
        {String(activeIndex + 1).padStart(2, "0")} / {String(screens.length).padStart(2, "0")}
      </div>
      <p className="mt-1.5 max-w-[280px] text-[16px] leading-[1.5] text-accent-900">{active.label[locale]}</p>
    </div>
  );

  return (
    <div className="flex flex-col gap-y-6 md:flex-row md:items-start">
      <div className="hidden flex-none md:block md:w-64" />
      <div
        ref={ref}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        onClick={onContainerClick}
        className="flex h-[466px] cursor-grab gap-3 overflow-x-auto overflow-y-hidden pb-2 pl-5 pr-5 sm:pl-8 md:flex-1 md:pl-0 [scroll-snap-type:x_mandatory] active:cursor-grabbing"
      >
        {screens.map((screen, i) => (
          <div
            key={screen.image}
            data-index={i}
            style={{ aspectRatio: aspect }}
            className={`relative flex-none cursor-pointer transition-all duration-300 [scroll-snap-align:start] ${
              i === activeIndex ? "h-[466px] shadow-lg" : "h-[440px]"
            }`}
          >
            <ImageSlot
              src={screen.image}
              alt={screen.label[locale]}
              label={screen.label[locale]}
              className="h-full w-full"
              fit="contain"
            />
          </div>
        ))}
      </div>
      <div className="flex-none px-5 sm:px-8 md:w-64 md:px-0 md:pr-64">{description}</div>
    </div>
  );
}
