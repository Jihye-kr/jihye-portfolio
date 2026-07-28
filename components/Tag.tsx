export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="border border-divider px-3 py-1 text-[13px] text-accent-700">
      {children}
    </span>
  );
}
