"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import type { Screen } from "@/content/projects";

const SWIPE_PX = 40; // 이만큼 밀면 다음 화면으로 넘어간다
const WHEEL_PAUSE_MS = 450; // 트랙패드를 한 번 밀 때 한 장만 넘긴다

// 가운데에서 떨어진 칸 수. 끝과 처음이 이어지도록 -length/2 ~ length/2로 접는다
function offsetFrom(center: number, index: number, length: number) {
  const d = (((index - center) % length) + length) % length;
  return d > length / 2 ? d - length : d;
}

export function ScreenWheel({ name, screens }: { name: string; screens: Screen[] }) {
  const [current, setCurrent] = useState(0);
  const [drag, setDrag] = useState<number | null>(null); // 누른 채 민 거리(px)
  const startX = useRef(0);
  const moved = useRef(false);
  const box = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const count = screens.length;
  const step = (d: number) => setCurrent((c) => (c + d + count) % count);

  // 옆으로 미는 트랙패드 동작. 브라우저의 "뒤로 가기"를 막아야 해서 passive가 아닌 리스너로 직접 단다
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let last = 0;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (Math.abs(e.deltaX) < 8 || e.timeStamp - last < WHEEL_PAUSE_MS) return;
      last = e.timeStamp;
      setCurrent((c) => (c + (e.deltaX > 0 ? 1 : -1) + count) % count);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [count]);

  const down = (e: PointerEvent) => {
    if (e.button !== 0) return;
    startX.current = e.clientX;
    moved.current = false;
    setDrag(0);
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (drag === null) return;
    const d = e.clientX - startX.current;
    if (Math.abs(d) > 6 && !moved.current) {
      moved.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    setDrag(d);
  };
  const up = () => {
    if (drag !== null && Math.abs(drag) > SWIPE_PX) step(drag < 0 ? 1 : -1);
    setDrag(null);
  };
  const press = (offset: number) => {
    if (moved.current) return; // 밀고 난 뒤의 클릭은 무시한다
    if (offset === 0) dialog.current?.showModal();
    else step(offset > 0 ? 1 : -1);
  };

  const shown = screens[current];
  const dragged = Math.max(-1, Math.min(1, (drag ?? 0) / 240));

  return (
    <div role="group" aria-roledescription="화면 넘겨 보기" aria-label={`${name} 주요 기능 화면`} className="wheel w-full" data-dragging={drag !== null ? "" : undefined}>
      <div
        ref={box}
        className="relative h-[calc(var(--w)*16/9)] cursor-grab touch-pan-y select-none overflow-hidden [--w:clamp(212px,20vw,264px)] active:cursor-grabbing"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={() => setDrag(null)}
      >
        {screens.map((s, i) => {
          const offset = offsetFrom(current, i, count);
          const p = offsetFrom(current - dragged, i, count);
          return (
            <button
              key={s.title}
              type="button"
              tabIndex={offset === 0 ? 0 : -1}
              aria-hidden={offset !== 0}
              aria-label={`${s.title} 크게 보기`}
              onClick={() => press(offset)}
              className="wheel-slide absolute top-0 left-1/2 -ml-[calc(var(--w)/2)] w-(--w) cursor-pointer"
              style={{ "--p": p, "--a": Math.abs(p), zIndex: 10 - Math.round(Math.abs(p) * 4), pointerEvents: Math.abs(offset) > 1 ? "none" : undefined } as CSSProperties}
            >
              <Image src={s.image} alt={s.alt} sizes="264px" draggable={false} priority={i === 0} className="block h-auto w-full rounded-2xl border border-line" />
            </button>
          );
        })}
        <Arrow side="left" label={`${name} 이전 화면`} onClick={() => step(-1)} />
        <Arrow side="right" label={`${name} 다음 화면`} onClick={() => step(1)} />
      </div>

      <div aria-live="polite" className="mx-auto mt-4 min-h-20 max-w-md px-5 text-center">
        <h4 className="text-lg font-bold">{shown.title}</h4>
        <p className="text-balance text-base leading-normal">{shown.caption}</p>
      </div>

      <dialog
        ref={dialog}
        aria-label={shown.title}
        onClick={() => dialog.current?.close()}
        className="m-auto max-h-none max-w-none bg-transparent p-0 text-white"
      >
        <Image src={shown.image} alt={shown.alt} sizes="50vh" className="h-[min(82svh,160vw)] w-auto rounded-2xl" />
        <button type="button" className="mx-auto mt-3 flex min-h-11 items-center px-4 font-semibold">닫기</button>
      </dialog>
    </div>
  );
}

function Arrow({ side, label, onClick }: { side: "left" | "right"; label: string; onClick: () => void }) {
  const place = side === "left" ? "left-[max(8px,calc(50%-var(--w)*0.92-24px))]" : "right-[max(8px,calc(50%-var(--w)*0.92-24px))]";
  return (
    <button
      type="button"
      aria-label={label}
      onPointerDown={(e) => e.stopPropagation()}
      onClick={onClick}
      className={`absolute top-1/2 z-20 -mt-6 grid size-12 cursor-pointer place-items-center rounded-full border border-ink bg-white text-ink transition-colors hover:bg-ink hover:text-white ${place}`}
    >
      <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d={side === "left" ? "M14.5 5.5 8 12l6.5 6.5" : "M9.5 5.5 16 12l-6.5 6.5"} />
      </svg>
    </button>
  );
}
