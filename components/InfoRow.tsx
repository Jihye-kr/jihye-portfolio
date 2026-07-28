export function InfoRow({
  label,
  value,
  borderBottom = false,
}: {
  label: React.ReactNode;
  value: React.ReactNode;
  borderBottom?: boolean;
}) {
  return (
    <div
      className={`flex justify-between gap-5 border-t border-divider py-[11px] text-[14.5px] ${
        borderBottom ? "border-b" : ""
      }`}
    >
      <span className="text-accent-600">{label}</span>
      <span>{value}</span>
    </div>
  );
}
