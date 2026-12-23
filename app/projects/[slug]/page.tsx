import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Bold } from "@/components/Bold";
import { Footer } from "@/components/Footer";
import { ScreenWheel } from "@/components/ScreenWheel";
import { PROJECTS } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) notFound();
  const d = p.detail;

  return (
    <>
      <main>
        <header className={p.stage}>
          <div className="page pt-6 pb-10">
            <Link className="text-link" href="/#ai">처음으로</Link>
            <h1 className="mt-6 text-hero leading-tight font-extrabold tracking-tight">{p.name}</h1>
            <p className="mt-2 text-lead font-semibold">{p.summary}</p>
          </div>
          <div className="pb-10"><ScreenWheel name={p.name} screens={p.screens} /></div>
        </header>

        <div className="page">
          <Part title="문제"><p className="text-lead font-semibold">{p.problem}</p></Part>
          <Part title="역할과 판단">
            <p className="font-semibold">{d.role}</p>
            <ul className="mt-3 space-y-2">{d.decisions.map((x) => <li key={x}>{x}</li>)}</ul>
          </Part>
          <Part title="과정">
            <ol className="list-decimal space-y-2 pl-5 marker:font-semibold marker:text-accent">
              {p.process.map((s) => <li key={s} className="pl-1"><Bold text={s} /></li>)}
            </ol>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <Share title="AI가 한 것" items={d.ai} />
              <Share title="내가 정한 것" items={d.me} />
            </div>
          </Part>
          <Part title="결과">
            <dl className="grid gap-6 sm:grid-cols-2">
              {d.results.map((r) => (
                <div key={r.value} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-base text-muted">{r.label}</dt>
                  <dd className="text-[clamp(1.5rem,2.4vw,2rem)] leading-snug font-extrabold text-accent">{r.value}</dd>
                </div>
              ))}
            </dl>
          </Part>
          <Part title="배운 점"><p>{d.learned}</p></Part>
          <Part title="사용한 도구"><p>{d.tools}</p></Part>
          <Part title="링크">
            <div className="flex flex-wrap gap-x-6">
              <a className="text-link" href={p.site}>사이트 열기</a>
              <a className="text-link" href={p.github}>GitHub</a>
            </div>
          </Part>
        </div>
      </main>
      <Footer top={{ href: "/", label: "처음으로" }} />
    </>
  );
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-3 border-b border-line py-9 last:border-0 md:grid-cols-[200px_1fr] md:gap-8">
      <h2 className="text-xl font-extrabold">{title}</h2>
      <div className="max-w-[46em]">{children}</div>
    </section>
  );
}

function Share({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="border-t-2 border-ink pt-3">
      <h3 className="font-bold">{title}</h3>
      <ul className="mt-1 text-base">{items.map((x) => <li key={x}>{x}</li>)}</ul>
    </div>
  );
}
