import type { Project } from "@/content/projects";
import { Link } from "@/i18n/navigation";
import { ImageSlot } from "./ImageSlot";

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
    <Link
      href={`/work/${project.slug}`}
      className={`block h-[104px] overflow-hidden border-t border-divider transition-[height] duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:h-[350px] hover:bg-accent-100 ${
        isFirst ? "[@media(hover:none)]:h-[350px] [@media(hover:none)]:bg-accent-100" : ""
      } ${borderBottom ? "border-b" : ""}`}
    >
      <div className="flex h-[104px] items-center gap-4 sm:gap-7">
        <span className="w-6 font-mono text-[12px] text-accent-600 sm:w-8">
          {String(project.order).padStart(2, "0")}
        </span>
        <span className="font-heading text-[26px] sm:text-[40px]">{project.name}</span>
        <span className="hidden text-[15px] text-accent-600 sm:inline">{project.homeRoleLine[locale]}</span>
        <span className="ml-auto whitespace-nowrap font-mono text-[13px] text-accent-600">{project.period} →</span>
      </div>
      <div className="flex flex-col gap-3 pb-[22px]">
        <div className="text-center text-[14.5px] text-accent-800">{project.oneLiner[locale]}</div>
        <ImageSlot
          src={project.heroImage}
          alt={project.name}
          fit="contain"
          className="mx-auto aspect-video w-full max-w-[340px]"
        />
      </div>
    </Link>
  );
}
