function Mark({ className }: { className: string }) {
  return (
    <span className={`pointer-events-none absolute h-[9px] w-[9px] text-accent-400 ${className}`}>
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
    </span>
  );
}

/** "+" registration marks at each corner of a `relative` parent, standing in for shadows/radius per the design's flat, hairline aesthetic. */
export function CornerMarks() {
  return (
    <>
      <Mark className="-left-[4px] -top-[4px]" />
      <Mark className="-right-[4px] -top-[4px]" />
      <Mark className="-bottom-[4px] -left-[4px]" />
      <Mark className="-bottom-[4px] -right-[4px]" />
    </>
  );
}
