import type { SpecField } from "@/content/projects";
import { CornerMarks } from "./CornerMarks";

export function SpecSheet({ fields, locale }: { fields: SpecField[]; locale: "ko" | "en" }) {
  return (
    <div
      className="relative grid border border-divider"
      style={{ gridTemplateColumns: `repeat(${fields.length}, 1fr)` }}
    >
      <CornerMarks />
      {fields.map((field, i) => (
        <div
          key={field.label.en}
          className={`px-[22px] py-[18px] ${i < fields.length - 1 ? "border-r border-divider" : ""}`}
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">
            {field.label[locale]}
          </div>
          <div className="mt-[5px] text-[16px]">{field.value[locale]}</div>
        </div>
      ))}
    </div>
  );
}
