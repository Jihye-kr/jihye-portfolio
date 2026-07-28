import type { SpecField } from "@/content/projects";
import { CornerMarks } from "./CornerMarks";

export function SpecSheet({ fields, locale }: { fields: SpecField[]; locale: "ko" | "en" }) {
  const colsClass = fields.length === 4 ? "sm:grid-cols-4" : "sm:grid-cols-5";

  return (
    <div className={`relative grid grid-cols-1 border border-divider ${colsClass}`}>
      <CornerMarks />
      {fields.map((field, i) => (
        <div
          key={field.label.en}
          className={`px-[22px] py-[18px] ${
            i < fields.length - 1 ? "border-b border-divider sm:border-b-0 sm:border-r" : ""
          }`}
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
