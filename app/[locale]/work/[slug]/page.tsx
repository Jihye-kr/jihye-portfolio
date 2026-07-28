import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { BreadcrumbBar } from "@/components/BreadcrumbBar";
import { BulletList } from "@/components/BulletList";
import { Button } from "@/components/Button";
import { HorizontalScroller } from "@/components/HorizontalScroller";
import { ImageSlot } from "@/components/ImageSlot";
import { Nav } from "@/components/Nav";
import { SpecSheet } from "@/components/SpecSheet";
import { StatCard } from "@/components/StatCard";
import { Tag } from "@/components/Tag";
import { Link } from "@/i18n/navigation";
import { getAdjacentProjects, getProject, projects } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const t = await getTranslations("Project");
  const locale = (await getLocale()) as "ko" | "en";
  const { prev, next } = getAdjacentProjects(slug);

  return (
    <div>
      <Nav active="work" showResume />
      <BreadcrumbBar projectName={project.name} />

      <div className="grid items-end gap-6 px-5 sm:px-8 md:px-20 pb-9 pt-16 md:grid-cols-12">
        <div className="flex flex-col gap-4 md:col-span-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">{project.kicker[locale]}</div>
          <h1 className="font-heading text-[60px] font-semibold leading-[1.04] tracking-[-0.012em]">{project.name}</h1>
          <p className="max-w-[700px] text-[19px] leading-[1.5] text-accent-800">{project.summary[locale]}</p>
        </div>
        <div className="flex justify-start gap-2.5 md:col-span-4 md:justify-end">
          {project.links.github && (
            <Button href={project.links.github} external variant="secondary" className="text-[15px]">
              {t("githubLink")}
            </Button>
          )}
          {project.links.live && (
            <Button href={project.links.live} external className="text-[15px]">
              {t("liveLink")}
            </Button>
          )}
        </div>
      </div>

      <div className="px-5 sm:px-8 md:px-20">
        <SpecSheet fields={project.specSheet} locale={locale} />
      </div>

      <div className="px-5 sm:px-8 md:px-20 pt-7">
        <ImageSlot src={project.heroImage} alt={project.name} className="h-[480px] md:h-[520px]" />
      </div>

      <div className="mt-16 grid gap-6 border-t border-divider px-5 sm:px-8 md:px-20 pt-16 md:grid-cols-12">
        <div className="md:col-span-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">01</div>
          <h2 className="mt-1.5 font-heading text-[30px] font-semibold">{t("sectionProblem")}</h2>
        </div>
        <div className="flex max-w-[900px] flex-col gap-[18px] md:col-span-9">
          <p className="text-[15.5px] leading-[1.62] text-accent-800">{project.problemIntro[locale]}</p>
          {project.problemCards && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {project.problemCards.map((card) => (
                <div key={card.label.en} className="border-l-2 border-accent py-1.5 pl-3.5">
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">
                    {card.label[locale]}
                  </div>
                  <p className="mt-1.5 text-[14.5px] leading-[1.5] text-accent-800">{card.body[locale]}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid gap-6 px-5 sm:px-8 md:px-20 pt-16 md:grid-cols-12">
        <div className="md:col-span-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">02</div>
          <h2 className="mt-1.5 font-heading text-[30px] font-semibold">{t("sectionWhatIDid")}</h2>
          {project.whatIDidIntro && (
            <p className="mt-2.5 text-[13.5px] text-accent-600">{project.whatIDidIntro[locale]}</p>
          )}
        </div>
        <div className="flex flex-col gap-[26px] md:col-span-9">
          <BulletList items={project.whatIDidBullets.map((b) => b[locale])} />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {project.detailImages.map((image) => (
              <ImageSlot key={image.src} src={image.src} alt={image.alt[locale]} className="h-[280px]" />
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 px-5 sm:px-8 md:px-20 pt-16 md:grid-cols-12">
        <div className="md:col-span-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">03</div>
          <h2 className="mt-1.5 font-heading text-[30px] font-semibold">{t("sectionResults")}</h2>
        </div>
        <div className="flex flex-col gap-[22px] md:col-span-9">
          <div className="grid grid-cols-2 gap-4.5 sm:grid-cols-4">
            {project.stats.map((stat) => (
              <StatCard key={stat.label.en} value={stat.value} label={stat.label[locale]} />
            ))}
          </div>
          <p className="max-w-[900px] text-[15.5px] leading-[1.62] text-accent-800">{project.learnings[locale]}</p>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-[72px] border-t border-divider pt-14">
        <div className="flex flex-col gap-2 px-5 pb-5 sm:px-8 sm:flex-row sm:items-baseline sm:justify-between md:px-20">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">04</div>
            <h2 className="mt-1.5 font-heading text-[30px] font-semibold">{t("sectionAllScreens")}</h2>
          </div>
          <span className="font-mono text-[12px] text-accent-600">{t("scrollHint")}</span>
        </div>
        <HorizontalScroller screens={project.scrollerScreens} locale={locale} />
      </div>

      <div className="mt-16 grid grid-cols-1 border-t border-divider sm:grid-cols-2">
        <Link
          href={`/work/${prev.slug}`}
          className="border-b border-divider px-5 py-8 hover:bg-accent-100 sm:border-b-0 sm:border-r sm:px-8 md:px-20"
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">{t("prev")}</div>
          <div className="mt-2 font-heading text-[26px] font-semibold">{prev.name}</div>
        </Link>
        <Link href={`/work/${next.slug}`} className="px-5 py-8 text-right hover:bg-accent-100 sm:px-8 md:px-20">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">{t("next")}</div>
          <div className="mt-2 font-heading text-[26px] font-semibold">{next.name}</div>
        </Link>
      </div>
    </div>
  );
}
