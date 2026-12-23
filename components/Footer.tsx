import { SITE } from "@/content/site";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="page flex flex-wrap items-center justify-between gap-x-6 border-t border-white/25 py-5">
        <a className="text-link" href={`mailto:${SITE.email}`}>{SITE.email}</a>
        <a className="text-link" href="#about">맨 위로</a>
      </div>
    </footer>
  );
}
