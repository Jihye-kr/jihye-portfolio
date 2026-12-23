import Link from "next/link";
import { Bold } from "@/components/Bold";
import { Footer } from "@/components/Footer";
import { ScreenWheel } from "@/components/ScreenWheel";
import { CITYCHAT, LEARNED, PROJECTS, type Project } from "@/content/projects";
import { SITE } from "@/content/site";

export default function Home() {
  return (
    <>
      <main>
        <Intro />
        <section id="ai" aria-labelledby="ai-title">
          <h2 id="ai-title" className="page pt-12 pb-6 text-title font-extrabold tracking-tight lg:pt-16">AI와 함께 만든 프로젝트</h2>
          {PROJECTS.map((p) => <ProjectRow key={p.slug} project={p} />)}
          <p className="page py-10 text-lead lg:py-14">
            <strong className="mr-3 font-extrabold text-accent">배운 점</strong>
            {LEARNED}
          </p>
        </section>
        <FinalProject />
      </main>
      <Footer top={{ href: "#about", label: "맨 위로" }} />
    </>
  );
}

function Intro() {
  return (
    <section id="about" className="bg-accent text-white">
      <div className="page flex min-h-svh flex-col py-6">
        <nav aria-label="메뉴" className="flex justify-end gap-6 text-base font-semibold">
          <a className="inline-flex min-h-11 items-center hover:underline hover:underline-offset-4" href="#ai">AI 프로젝트</a>
          <a className="inline-flex min-h-11 items-center hover:underline hover:underline-offset-4" href="#next">최종 프로젝트</a>
        </nav>
        <div className="my-auto py-10">
          <p className="text-[clamp(1.3125rem,2.35vw,1.875rem)] font-bold">{SITE.greeting}</p>
          <h1 className="mt-3 max-w-[15.5em] text-hero leading-[1.27] font-extrabold tracking-tight">{SITE.headline}</h1>
          <p className="mt-6 text-lead">{SITE.goal}</p>
        </div>
        <div className="flex flex-wrap gap-x-6">
          <a className="text-link" href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <a className="text-link" href={SITE.github}>GitHub</a>
        </div>
      </div>
    </section>
  );
}

function ProjectRow({ project: p }: { project: Project }) {
  return (
    <article className="grid lg:min-h-[min(100svh,760px)] lg:grid-cols-2 lg:grid-rows-[1fr_auto_auto_1fr]">
      <div className="page pt-8 pb-5 lg:col-start-2 lg:row-start-2 lg:mx-0 lg:max-w-[640px] lg:pt-0 lg:pl-12">
        <div className="flex flex-wrap items-center justify-between gap-x-6">
          <h3 className="text-title font-extrabold tracking-tight">{p.name}</h3>
          <div className="flex gap-5 text-base">
            <a className="text-link" href={p.site}>사이트 열기</a>
            <a className="text-link" href={p.github}>GitHub</a>
          </div>
        </div>
        <p className="mt-1 text-lead leading-normal font-semibold">{p.summary}</p>
      </div>
      <div className={`${p.stage} flex items-center overflow-hidden py-10 lg:col-start-1 lg:row-span-4 lg:row-start-1`}>
        <ScreenWheel name={p.name} screens={p.screens} />
      </div>
      <div className="page pt-4 pb-8 lg:col-start-2 lg:row-start-3 lg:mx-0 lg:max-w-[640px] lg:pt-0 lg:pb-0 lg:pl-12">
        <dl className="text-base">
          <div className="flex gap-4 border-line py-3 lg:border-t">
            <dt className="w-12 shrink-0 font-bold">문제</dt>
            <dd>{p.problem}</dd>
          </div>
          <div className="flex gap-4 border-t border-line pt-3">
            <dt className="w-12 shrink-0 font-bold">과정</dt>
            <dd>
              <ol className="list-decimal space-y-1.5 pl-5 marker:font-semibold marker:text-accent">
                {p.process.map((s) => <li key={s} className="pl-1"><Bold text={s} /></li>)}
              </ol>
            </dd>
          </div>
        </dl>
        <Link className="text-link mt-4 text-accent" href={`/projects/${p.slug}`} aria-label={`${p.name} 자세히 보기`}>자세히 보기</Link>
      </div>
    </article>
  );
}

function FinalProject() {
  const c = CITYCHAT;
  return (
    <section id="next" aria-labelledby="next-title" className="bg-ink text-white">
      <div className="page flex min-h-[min(100svh,760px)] flex-col justify-center gap-12 py-14">
        <div>
          <p className="text-base font-bold">{c.label}</p>
          <h2 id="next-title" className="text-hero leading-tight font-extrabold tracking-tight">{c.name}</h2>
          <p className="mt-2 text-lead font-semibold">{c.summary}</p>
          <p className="mt-4 max-w-[44em] text-white/85">{c.plan}</p>
          <div className="mt-3 flex gap-5">
            <a className="text-link" href={c.site}>사이트 열기</a>
            <a className="text-link" href={c.github}>GitHub</a>
          </div>
        </div>
        <ol className="grid gap-x-6 gap-y-7 md:grid-cols-3">
          {c.weeks.map((w) => (
            <li key={w.title} className="border-t-2 border-white pt-3">
              <h3 className="text-lg font-bold">{w.title}</h3>
              <p className="mt-1 text-base text-white/85">{w.body}</p>
            </li>
          ))}
        </ol>
        <p><strong className="mr-3 font-extrabold">목표</strong>{c.goal}</p>
      </div>
    </section>
  );
}
