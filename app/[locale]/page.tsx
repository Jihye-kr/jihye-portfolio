import { useLocale, useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/Button";
import { CopyableText } from "@/components/CopyableText";
import { InfoRow } from "@/components/InfoRow";
import { Nav } from "@/components/Nav";
import { SelectedWorkRow } from "@/components/SelectedWorkRow";
import { Tag } from "@/components/Tag";
import { contact } from "@/content/contact";
import { projects } from "@/content/projects";

export async function generateMetadata() {
  const t = await getTranslations("Nav");
  return { title: `김지혜 | ${t("home")}` };
}

export default function HomePage() {
  const t = useTranslations("Home");
  const locale = useLocale() as "ko" | "en";

  return (
    <div>
      <Nav active="home" showClock showLocaleToggle showThemeToggle showResume />

      <div className="flex flex-col gap-6 px-5 pt-12 sm:px-8 sm:pt-16 md:flex-row md:items-start md:justify-between md:px-64 md:pt-[88px]">
        <h1 className="font-heading text-[38px] font-semibold leading-[1.04] tracking-[-0.012em] sm:text-[48px] md:text-[60px]">
          {t("greetingLine1")}
          <br />
          {t("greetingLine2")}
        </h1>
        <div className="flex flex-col gap-1.5 font-mono text-[13px] text-accent-600 md:pt-3.5 md:text-right">
          <a href={contact.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
            {contact.githubUrl.replace("https://", "")} ↗
          </a>
          <CopyableText text={contact.email} />
          <CopyableText text={contact.phone} />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 px-5 pt-6 sm:px-8 sm:pt-[30px] md:px-64">
        {t.raw("tags").map((tag: string) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>

      <div className="mt-10 border-y border-divider px-5 py-10 sm:px-8 sm:py-12 md:mt-16 md:px-64 md:py-16">
        <p className="max-w-[1160px] text-[15px] font-normal leading-[1.55] text-accent-800 sm:text-[16.5px] md:text-[18px]">
          {t.raw("statement").map((line: string, i: number) => (
            <span key={line} className={i === 0 ? "font-medium text-text" : undefined}>
              {i > 0 && <br />}
              {line}
            </span>
          ))}
        </p>
      </div>

      <div className="flex items-baseline justify-between px-5 pt-10 sm:px-8 sm:pt-12 md:px-64 md:pt-14">
        <h2 className="font-heading text-[30px] font-semibold">{t("selectedWork")}</h2>
        <span className="font-mono text-[13px] text-accent-600">{t("selectedWorkCount")}</span>
      </div>

      <div className="px-5 sm:px-8 md:px-64 pt-6">
        {projects.map((project, i) => (
          <SelectedWorkRow
            key={project.slug}
            project={project}
            index={i}
            locale={locale}
            borderBottom={i === projects.length - 1}
          />
        ))}
      </div>

      <div className="mt-[72px] grid grid-cols-1 gap-14 border-t border-divider px-5 sm:px-8 md:px-64 pt-14 md:grid-cols-2">
        <div className="flex flex-col gap-5">
          <div className="inline-flex w-fit items-center gap-2 font-mono text-[13px] text-accent-700">
            <span className="h-[7px] w-[7px] bg-accent" />
            {t("statusBadge")}
          </div>
          <h3 className="max-w-[520px] font-heading text-[34px] font-semibold">{t("subheading")}</h3>
          <p className="text-[15.5px] leading-[1.62] text-accent-800">
            {t.raw("body").map((line: string, i: number) => (
              <span key={line}>
                {i > 0 && <br />}
                {line}
              </span>
            ))}
          </p>
          <div className="mt-1 flex gap-3">
            <Button href="/resume.pdf" download={contact.resumeFilename[locale]} className="text-[16px]">
              {t("ctaResume")}
            </Button>
            <Button href="/about" variant="secondary" className="text-[16px]">
              {t("ctaInfo")}
            </Button>
          </div>
        </div>
        <div>
          <InfoRow label={t("infoTable.education")} value={t("infoTable.educationValue")} />
          <InfoRow label={t("infoTable.training")} value={t("infoTable.trainingValue")} />
          <InfoRow label={t("infoTable.awards")} value={t("infoTable.awardsValue")} />
          <InfoRow label={t("infoTable.commercial")} value={t("infoTable.commercialValue")} />
          <InfoRow label={t("infoTable.location")} value={t("infoTable.locationValue")} borderBottom />
        </div>
      </div>

      <div className="mt-[88px] bg-accent-900 px-5 py-12 text-bg sm:px-8 md:px-64 md:py-[72px]">
        <div className="font-heading text-[18px] font-semibold leading-none sm:text-[24px] md:text-[32px]">
          김지혜 포토폴리오
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-3 font-mono text-[13px] opacity-75 md:mt-14">
          <CopyableText text={contact.email} />
          <a href={contact.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
            {contact.githubUrl.replace("https://", "")}
          </a>
          <span>© 2026 KIM JIHYE</span>
        </div>
      </div>
    </div>
  );
}
