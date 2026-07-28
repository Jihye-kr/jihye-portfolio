"use client";

import { useRef } from "react";
import type { LocalizedText } from "@/content/projects";
import { CornerMarks } from "./CornerMarks";
import { ImageSlot } from "./ImageSlot";

const TILE_COUNT = 6;

function basePosition(i: number) {
  return { x: i * 190 - 475, y: i * 34 - 85, z: -i * 120 };
}

function transformFor(i: number, nx: number, ny: number) {
  const { x, y, z } = basePosition(i);
  const k = (i + 1) / TILE_COUNT;
  return `translate3d(${x + nx * 60 * k}px, ${y + ny * 46 * k}px, ${z}px) rotateY(${-32 + nx * 7}deg) rotateX(${2 + ny * 3}deg)`;
}

export function MotionTilesFan({
  tiles,
  locale,
}: {
  tiles: { image: string; label: LocalizedText }[];
  locale: "ko" | "en";
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);

  const place = (i: number, nx: number, ny: number) => {
    const el = tileRefs.current[i];
    if (el) el.style.transform = transformFor(i, nx, ny);
  };

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const w = wrapRef.current;
    if (!w) return;
    const r = w.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    for (let i = 0; i < TILE_COUNT; i++) place(i, nx, ny);
  };

  const handleLeave = () => {
    for (let i = 0; i < TILE_COUNT; i++) place(i, 0, 0);
  };

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative mb-6 h-[360px] overflow-hidden [perspective:1700px] [perspective-origin:50%_46%] md:h-[560px]"
    >
      {tiles.map((tile, i) => (
        <div
          key={tile.image}
          ref={(el) => {
            tileRefs.current[i] = el;
          }}
          className="absolute left-1/2 top-1/2 h-[270px] w-[420px] -ml-[210px] -mt-[135px] border border-divider bg-bg transition-transform duration-[600ms] ease-[cubic-bezier(0.2,0.7,0.2,1)]"
          style={{ zIndex: TILE_COUNT - i, transform: transformFor(i, 0, 0) }}
        >
          <div className="relative h-full w-full">
            <CornerMarks />
            <ImageSlot src={tile.image} alt={tile.label[locale]} label={tile.label[locale]} className="h-full w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}
