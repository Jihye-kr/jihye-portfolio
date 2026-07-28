import { CornerMarks } from "./CornerMarks";

export function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="relative border border-divider p-5">
      <CornerMarks />
      <div className="font-heading text-[40px] font-semibold leading-none">{value}</div>
      <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">{label}</div>
    </div>
  );
}
