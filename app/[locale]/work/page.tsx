import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MotionTilesFan } from "@/components/MotionTilesFan";
import { Nav } from "@/components/Nav";
import { Tag } from "@/components/Tag";
import { projects, workFan } from "@/content/projects";

export default function WorkPage() {
  const t = useTranslations("Work");
  const locale = useLocale() as "ko" | "en";

  return (
    <div>
      <Nav active="work" showClock showLocaleToggle />

      <div className="flex flex-col gap-4 px-5 pb-7 pt-12 sm:px-8 md:flex-row md:items-end md:justify-between md:px-20 md:pt-16">
        <h1 className="font-heading text-[44px] font-semibold leading-[1.04] tracking-[-0.012em] sm:text-[56px] md:text-[76px]">
          {t("title")}
        </h1>
        <div className="flex flex-wrap gap-2">
          {t.raw("filters").map((filter: string) => (
            <Tag key={filter}>{filter}</Tag>
          ))}
        </div>
      </div>

      <MotionTilesFan tiles={workFan} locale={locale} />

      <div className="px-5 pb-[72px] sm:px-8 md:px-20">
        {projects.map((project, i) => (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            className={`flex flex-col gap-1.5 border-t border-divider py-5 hover:bg-accent-100 sm:flex-row sm:items-start sm:gap-6 sm:py-[26px] ${
              i === projects.length - 1 ? "border-b" : ""
            }`}
          >
            <span className="font-mono text-[12px] text-accent-500 sm:w-8">{String(project.order).padStart(2, "0")}</span>
            <div className="flex-1">
              <div className="flex items-baseline justify-between gap-3">
                <div className="font-heading text-[26px] font-semibold sm:text-[34px]">{project.name}</div>
                <span className="font-mono text-[13px] text-accent-600 sm:hidden">{project.period}</span>
              </div>
              <div className="mt-1.5 text-[14.5px] text-accent-600">{project.workRoleLine[locale]}</div>
              <div className="mt-2 text-[14.5px]">{project.oneLiner[locale]}</div>
            </div>
            <span className="hidden font-mono text-[13px] text-accent-600 sm:block">{project.period}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
