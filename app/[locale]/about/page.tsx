import { useTranslations } from "next-intl";
import { InfoRow } from "@/components/InfoRow";
import { Nav } from "@/components/Nav";
import { Tag } from "@/components/Tag";
import { contact } from "@/content/contact";
import { skills } from "@/content/skills";

export default function AboutPage() {
  const t = useTranslations("About");
  const workBlocks = ["overall", "communication", "web", "devops"] as const;
  const timeline = t.raw("timeline") as { date: string; title: string; subtitle: string }[];

  return (
    <div>
      <Nav active="info" showResume />

      <div className="grid items-end gap-14 border-b border-divider px-5 sm:px-8 md:px-20 pb-10 pt-16 md:grid-cols-12">
        <div className="flex flex-col gap-5 md:col-span-7">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">{t("kicker")}</div>
          <h1 className="font-heading text-[52px] font-semibold leading-[1.1]">
            {t("name")}
            <br />
            {t("role")}
          </h1>
          <p className="max-w-[640px] text-[15.5px] leading-[1.62] text-accent-800">{t("intro")}</p>
        </div>
        <div className="md:col-span-5">
          <InfoRow label={t("contactLabels.email")} value={contact.email} />
          <InfoRow label={t("contactLabels.tel")} value={contact.phone} />
          <InfoRow label={t("contactLabels.github")} value={contact.github} />
          <InfoRow label={t("contactLabels.resume")} value={t("resumeValue")} borderBottom />
        </div>
      </div>

      <div className="mt-6 grid gap-6 border-t border-divider px-5 sm:px-8 md:px-20 pt-16 md:grid-cols-12">
        <div className="md:col-span-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">01</div>
          <h2 className="mt-1.5 font-heading text-[30px] font-semibold">{t("section01")}</h2>
        </div>
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 md:col-span-9">
          {workBlocks.map((block) => (
            <div key={block}>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">
                {t(`howIWork.${block}.title`)}
              </div>
              <ul className="mt-2.5 flex list-disc flex-col gap-[11px] pl-[19px]">
                {t.raw(`howIWork.${block}.items`).map((item: string) => (
                  <li key={item} className="text-[15.5px] leading-[1.6] text-accent-800">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 px-5 sm:px-8 md:px-20 pt-16 md:grid-cols-12">
        <div className="md:col-span-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">02</div>
          <h2 className="mt-1.5 font-heading text-[30px] font-semibold">{t("section02")}</h2>
        </div>
        <div className="flex flex-col md:col-span-9">
          {timeline.map((row, i) => (
            <div
              key={row.title}
              className={`flex flex-col gap-1 border-t border-divider py-4 sm:flex-row sm:gap-7 ${
                i === timeline.length - 1 ? "border-b" : ""
              }`}
            >
              <span className="w-[150px] flex-none font-mono text-[12.5px] text-accent-600">{row.date}</span>
              <div>
                <div className="text-[16.5px]">{row.title}</div>
                {row.subtitle && <div className="mt-0.5 text-[14px] text-accent-600">{row.subtitle}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 px-5 sm:px-8 md:px-20 pb-[72px] pt-16 md:grid-cols-12">
        <div className="md:col-span-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">03</div>
          <h2 className="mt-1.5 font-heading text-[30px] font-semibold">{t("section03")}</h2>
        </div>
        <div className="flex flex-wrap gap-1.5 md:col-span-9">
          {skills.map((skill) => (
            <Tag key={skill}>{skill}</Tag>
          ))}
        </div>
      </div>
    </div>
  );
}
