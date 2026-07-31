export function Tag({
  children,
  onClick,
  active = false,
  disabled = false,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  active?: boolean;
  disabled?: boolean;
}) {
  return (
    <span
      onClick={disabled ? undefined : onClick}
      className={`border px-3 py-1 text-[13px] transition-colors ${
        disabled
          ? "border-divider text-accent-400"
          : onClick
            ? `cursor-pointer border-divider hover:bg-accent-100 ${active ? "bg-accent-100 text-fg" : "text-accent-700"}`
            : "cursor-default border-divider text-accent-700"
      }`}
    >
      {children}
    </span>
  );
}
