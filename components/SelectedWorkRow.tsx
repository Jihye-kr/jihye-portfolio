import type { Project } from "@/content/projects";
import { ImageSlot } from "./ImageSlot";
import { Tag } from "./Tag";

// ponytail: real per-row tap accordion (only first row default-open, rest
// toggle on tap) needs JS state; CSS-only default-open-first covers the
// spec's headline behavior. Add a small client toggle if the accordion
// interaction is requested.
export function SelectedWorkRow({
  project,
  index,
  locale,
  borderBottom = false,
}: {
  project: Project;
  index: number;
  locale: "ko" | "en";
  borderBottom?: boolean;
}) {
  const isFirst = index === 0;

  return (
    <div
      className={`h-[104px] overflow-hidden border-t border-divider transition-[height] duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:h-[320px] hover:bg-accent-100 ${
        isFirst ? "[@media(hover:none)]:h-[620px] [@media(hover:none)]:bg-accent-100 sm:[@media(hover:none)]:h-[320px]" : ""
      } ${borderBottom ? "border-b" : ""}`}
    >
      <div className="flex h-[104px] items-center gap-4 sm:gap-7">
        <span className="w-6 font-mono text-[12px] text-accent-600 sm:w-8">
          {String(project.order).padStart(2, "0")}
        </span>
        <span className="font-heading text-[26px] sm:text-[40px]">{project.name}</span>
        <span className="hidden text-[15px] text-accent-600 sm:inline">{project.homeRoleLine[locale]}</span>
        <span className="ml-auto font-mono text-[13px] text-accent-600">{project.year} →</span>
      </div>
      <div className="flex flex-col gap-3 pb-[22px] sm:flex-row sm:gap-4">
        <ImageSlot src={project.homeImages[0]} alt={`${project.name} 1`} className="h-[140px] sm:h-[190px] sm:flex-[2]" />
        <ImageSlot src={project.homeImages[1]} alt={`${project.name} 2`} className="h-[140px] sm:h-[190px] sm:flex-1" />
        <div className="flex flex-1 flex-col gap-2.5">
          <div className="text-[14.5px] text-accent-800 sm:hidden">{project.homeRoleLine[locale]}</div>
          <div className="text-[14.5px] text-accent-800">{project.homeBlurb[locale]}</div>
          <div className="flex flex-wrap gap-1.5">
            {project.homeHighlightStack.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
