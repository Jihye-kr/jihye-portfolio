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
}: {
  src: string;
  alt: string;
  label?: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden border border-divider bg-[repeating-linear-gradient(45deg,var(--color-divider)_0_1px,transparent_1px_11px)] ${className}`}
    >
      {!failed && (
        <Image
          src={`/${src}`}
          alt={alt}
          fill
          sizes="100vw"
          className="object-cover"
          onError={() => setFailed(true)}
        />
      )}
      {failed && (
        <div className="flex h-full w-full items-center justify-center p-4 text-center font-mono text-[12px] leading-snug text-accent-600">
          {label ?? alt}
        </div>
      )}
    </div>
  );
}
