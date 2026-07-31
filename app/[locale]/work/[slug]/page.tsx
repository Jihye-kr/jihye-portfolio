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

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  return { title: project?.name };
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

  let sectionCount = 1;
  const numLabel = () => String(++sectionCount).padStart(2, "0");

  return (
    <div>
      <Nav active="work" showResume />
      <BreadcrumbBar projectName={project.name} />

      <div className="grid items-end gap-6 px-5 sm:px-8 md:px-64 pb-9 pt-16 md:grid-cols-12">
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

      <div className="px-5 sm:px-8 md:px-64">
        <SpecSheet fields={project.specSheet} locale={locale} />
      </div>

      <div className="px-5 sm:px-8 md:px-64 pt-7">
        <ImageSlot src={project.heroImage} alt={project.name} className="h-[480px] md:h-[520px]" fit="contain" />
      </div>

      <div className="mt-16 grid gap-6 border-t border-divider px-5 sm:px-8 md:px-64 pt-16 md:grid-cols-12">
        <div className="md:col-span-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">01</div>
          <h2 className="mt-1.5 font-heading text-[30px] font-semibold">{t("sectionProblem")}</h2>
        </div>
        <div className="flex max-w-[900px] flex-col gap-[18px] md:col-span-9">
          {project.overviewQuote && (
            <blockquote className="border-l-2 border-accent pl-4 md:pl-5">
              <p className="font-heading text-[19px] md:text-[21px] italic leading-[1.5] text-accent-900">
                &ldquo;{project.overviewQuote.quote[locale]}&rdquo;
              </p>
              {project.overviewQuote.source && (
                <footer className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-accent-600">
                  — {project.overviewQuote.source[locale]}
                </footer>
              )}
            </blockquote>
          )}
          {project.overviewTagline && (
            <p className="text-[17px] font-semibold leading-[1.5] text-accent-900">{project.overviewTagline[locale]}</p>
          )}
          <p className="text-[15.5px] leading-[1.62] text-accent-800">{project.problemIntro[locale]}</p>
          {project.overviewMeta && (
            <p className="border-t border-divider pt-4 text-[13.5px] leading-[1.6] text-accent-600">
              {project.overviewMeta[locale]}
            </p>
          )}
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

      {project.keyFeatures ? (
        <div className="grid gap-6 px-5 sm:px-8 md:px-64 pt-16 md:grid-cols-12">
          <div className="md:col-span-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">{numLabel()}</div>
            <h2 className="mt-1.5 font-heading text-[30px] font-semibold">{t("sectionKeyFeatures")}</h2>
          </div>
          <div className="flex flex-col gap-5 md:col-span-9">
            {project.keyFeatures.map((feature) => (
              <div key={feature.label.en} className="border-b border-divider pb-5 last:border-b-0 last:pb-0">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">
                  {feature.label[locale]}
                </div>
                <p className="mt-1.5 max-w-[880px] text-[15px] leading-[1.6] text-accent-800">
                  {feature.body[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid gap-6 px-5 sm:px-8 md:px-64 pt-16 md:grid-cols-12">
          <div className="md:col-span-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">{numLabel()}</div>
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
      )}

      {project.techStackPrinciple ? (
        <div className="grid gap-6 px-5 sm:px-8 md:px-64 pt-16 md:grid-cols-12">
          <div className="md:col-span-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">{numLabel()}</div>
            <h2 className="mt-1.5 font-heading text-[30px] font-semibold">{t("sectionTechStack")}</h2>
          </div>
          <div className="flex flex-col gap-[22px] md:col-span-9">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
            <p className="max-w-[900px] text-[15.5px] leading-[1.62] text-accent-800">
              {project.techStackPrinciple[locale]}
            </p>
            <div className="grid grid-cols-2 gap-4.5 sm:grid-cols-4">
              {project.stats.map((stat) => (
                <StatCard key={stat.label.en} value={stat.value} label={stat.label[locale]} />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 px-5 sm:px-8 md:px-64 pt-16 md:grid-cols-12">
          <div className="md:col-span-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">{numLabel()}</div>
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
      )}

      {project.troubleshooting && (
        <div className="grid gap-6 px-5 sm:px-8 md:px-64 pt-16 md:grid-cols-12">
          <div className="md:col-span-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">{numLabel()}</div>
            <h2 className="mt-1.5 font-heading text-[30px] font-semibold">{t("sectionTroubleshooting")}</h2>
          </div>
          <div className="flex flex-col gap-8 md:col-span-9">
            {project.troubleshooting.map((item, i) => (
              <div key={item.problem.en} className="flex flex-col gap-2">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[12px] text-accent-600">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-[16px] font-semibold text-accent-900">{item.problem[locale]}</h3>
                </div>
                <p className="max-w-[880px] text-[15px] leading-[1.65] text-accent-800">{item.solution[locale]}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {project.deployment && (
        <div className="grid gap-6 px-5 sm:px-8 md:px-64 pt-16 md:grid-cols-12">
          <div className="md:col-span-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">{numLabel()}</div>
            <h2 className="mt-1.5 font-heading text-[30px] font-semibold">{t("sectionDeployment")}</h2>
          </div>
          <div className="md:col-span-9">
            <p className="max-w-[900px] text-[15.5px] leading-[1.62] text-accent-800">{project.deployment[locale]}</p>
          </div>
        </div>
      )}

      <div className="mt-[72px] border-t border-divider pt-14">
        <div className="flex flex-col gap-2 px-5 pb-5 sm:px-8 sm:flex-row sm:items-baseline sm:justify-between md:px-64">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">{numLabel()}</div>
            <h2 className="mt-1.5 font-heading text-[30px] font-semibold">{t("sectionAllScreens")}</h2>
          </div>
          <span className="font-mono text-[12px] text-accent-600">{t("scrollHint")}</span>
        </div>
        <HorizontalScroller screens={project.scrollerScreens} locale={locale} aspect={project.scrollerAspect} />
      </div>

      <div className="mt-16 grid grid-cols-1 border-t border-divider sm:grid-cols-2">
        <Link
          href={`/work/${prev.slug}`}
          className="border-b border-divider px-5 py-8 hover:bg-accent-100 sm:border-b-0 sm:border-r sm:px-8 md:px-64"
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">{t("prev")}</div>
          <div className="mt-2 font-heading text-[26px] font-semibold">{prev.name}</div>
        </Link>
        <Link href={`/work/${next.slug}`} className="px-5 py-8 text-right hover:bg-accent-100 sm:px-8 md:px-64">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">{t("next")}</div>
          <div className="mt-2 font-heading text-[26px] font-semibold">{next.name}</div>
        </Link>
      </div>
    </div>
  );
}
