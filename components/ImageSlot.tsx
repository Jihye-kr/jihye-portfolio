"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Renders `/public/<src>` if present; falls back to a labeled hairline
 * placeholder box (matching the design reference's empty image slots) until
 * the real capture is dropped in at that path.
 */
export function ImageSlot({
  src,
  alt,
  label,
  className = "",
  fit = "cover",
}: {
  src: string;
  alt: string;
  label?: string;
  className?: string;
  fit?: "cover" | "contain";
}) {
  const [failed, setFailed] = useState(false);
  const empty = failed || !src;

  return (
    <div
      className={`relative overflow-hidden ${
        empty ? "bg-[repeating-linear-gradient(45deg,var(--color-divider)_0_1px,transparent_1px_11px)]" : ""
      } ${className}`}
    >
      {!empty && (
        <Image
          src={`/${src}`}
          alt={alt}
          fill
          sizes="100vw"
          className={fit === "contain" ? "object-contain" : "object-cover"}
          onError={() => setFailed(true)}
        />
      )}
      {empty && (
        <div className="flex h-full w-full items-center justify-center p-4 text-center font-mono text-[12px] leading-snug text-accent-600">
          {label ?? alt}
        </div>
      )}
    </div>
  );
}
