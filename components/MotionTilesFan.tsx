"use client";

import { useEffect, useRef, useState } from "react";
import { getProject, type LocalizedText, type ProjectSlug } from "@/content/projects";
import { useRouter } from "@/i18n/navigation";
import { ImageSlot } from "./ImageSlot";

function basePosition(i: number, count: number) {
  const xOffset = ((count - 1) * 260) / 2;
  const yOffset = ((count - 1) * 40) / 2;
  return { x: i * 260 - xOffset, y: i * 40 - yOffset, z: -i * 80 };
}

function transformFor(i: number, count: number, nx: number, ny: number, active: boolean) {
  const { x, y, z } = basePosition(i, count);
  const k = (i + 1) / count;
  const liftY = active ? -36 : 0;
  const liftZ = active ? 220 : 0;
  const rotY = active ? 0 : -18 + nx * 7;
  const rotX = active ? 0 : 2 + ny * 3;
  return `translate3d(${x + nx * 60 * k}px, ${y + ny * 46 * k + liftY}px, ${z + liftZ}px) rotateY(${rotY}deg) rotateX(${rotX}deg)`;
}

export function MotionTilesFan({
  tiles,
  locale,
}: {
  tiles: { image: string; label: LocalizedText; slug: ProjectSlug }[];
  locale: "ko" | "en";
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [closingIndex, setClosingIndex] = useState<number | null>(null);
  const prevActiveRef = useRef<number | null>(null);
  const router = useRouter();
  const count = tiles.length;
  const CLOSE_MS = 850;

  const place = (i: number, nx: number, ny: number) => {
    const el = tileRefs.current[i];
    if (!el) return;
    el.style.transform = transformFor(i, count, nx, ny, activeIndex === i);
    el.style.zIndex = String(activeIndex === i ? count + 1 : count - i);
  };

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const w = wrapRef.current;
    if (!w) return;
    const r = w.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    for (let i = 0; i < count; i++) place(i, nx, ny);
  };

  const handleLeave = () => {
    for (let i = 0; i < count; i++) place(i, 0, 0);
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const onOutsideClick = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setActiveIndex(null);
    };
    document.addEventListener("click", onOutsideClick);
    return () => document.removeEventListener("click", onOutsideClick);
  }, [activeIndex]);

  useEffect(() => {
    const prev = prevActiveRef.current;
    prevActiveRef.current = activeIndex;
    if (prev === null || prev === activeIndex) return;
    setClosingIndex(prev);
    const t = setTimeout(() => setClosingIndex((c) => (c === prev ? null : c)), CLOSE_MS);
    return () => clearTimeout(t);
  }, [activeIndex]);

  const handleTileClick = (e: React.MouseEvent, i: number, slug: ProjectSlug) => {
    e.stopPropagation();
    if (activeIndex === i) {
      router.push(`/work/${slug}`);
    } else {
      setActiveIndex(i);
    }
  };

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={() => setActiveIndex(null)}
      className="relative mb-6 h-[360px] overflow-hidden [perspective:1700px] [perspective-origin:50%_46%] md:h-[560px]"
    >
      {tiles.map((tile, i) => (
        <div
          key={tile.image}
          ref={(el) => {
            tileRefs.current[i] = el;
          }}
          onClick={(e) => handleTileClick(e, i, tile.slug)}
          className="absolute left-1/2 top-1/2 h-[270px] w-[420px] -ml-[210px] -mt-[135px] cursor-pointer border-[0.5px] border-divider bg-bg transition-transform ease-[cubic-bezier(0.2,0.7,0.2,1)]"
          style={{
            zIndex: activeIndex === i ? count + 1 : count - i,
            transform: transformFor(i, count, 0, 0, activeIndex === i),
            transitionDuration: `${closingIndex === i ? CLOSE_MS : 600}ms`,
          }}
        >
          <div className="flex h-full w-full flex-col">
            <div className="shrink-0 px-3 py-1.5 text-right font-mono text-[12px] text-accent-600">{getProject(tile.slug)?.name}</div>
            <div className="relative min-h-0 flex-1">
              <ImageSlot src={tile.image} alt={tile.label[locale]} label={tile.label[locale]} className="h-full w-full" fit="contain" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
