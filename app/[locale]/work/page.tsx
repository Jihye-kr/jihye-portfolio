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

      <div className="flex items-end justify-between px-20 pb-7 pt-16">
        <h1 className="font-heading text-[56px] font-semibold leading-[1.04] tracking-[-0.012em] md:text-[76px]">
          {t("title")}
        </h1>
        <div className="flex flex-wrap gap-2">
          {t.raw("filters").map((filter: string) => (
            <Tag key={filter}>{filter}</Tag>
          ))}
        </div>
      </div>

      <MotionTilesFan tiles={workFan} locale={locale} />

      <div className="px-20 pb-[72px]">
        {projects.map((project, i) => (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            className={`flex items-start gap-6 border-t border-divider py-[26px] hover:bg-accent-100 ${
              i === projects.length - 1 ? "border-b" : ""
            }`}
          >
            <span className="w-8 font-mono text-[12px] text-accent-500">{String(project.order).padStart(2, "0")}</span>
            <div className="flex-1">
              <div className="font-heading text-[34px] font-semibold">{project.name}</div>
              <div className="mt-1.5 text-[14.5px] text-accent-600">{project.workRoleLine[locale]}</div>
              <div className="mt-2 text-[14.5px]">{project.oneLiner[locale]}</div>
            </div>
            <span className="font-mono text-[13px] text-accent-600">{project.period}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
