"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";
import type { FilterTag, Project } from "@/content/projects";
import { Tag } from "./Tag";

const FILTER_KEYS: (FilterTag | "all")[] = ["all", "team", "solo", "commercial"];

export function WorkFilterList({
  title,
  filters,
  projects,
  fan,
  locale,
}: {
  title: string;
  filters: string[];
  projects: Project[];
  fan: React.ReactNode;
  locale: "ko" | "en";
}) {
  const [active, setActive] = useState<FilterTag | "all">("all");

  return (
    <>
      <div className="flex flex-col gap-4 px-5 pb-7 pt-12 sm:px-8 md:flex-row md:items-end md:justify-between md:px-64 md:pt-16">
        <h1 className="font-heading text-[44px] font-semibold leading-[1.04] tracking-[-0.012em] sm:text-[56px] md:text-[76px]">
          {title}
        </h1>
        <div className="flex flex-wrap gap-2">
          {filters.map((label, i) => {
            const key = FILTER_KEYS[i];
            if (key === "all") {
              return (
                <Tag key={label} disabled>
                  {label}
                </Tag>
              );
            }
            return (
              <Tag key={label} active={active === key} onClick={() => setActive((c) => (c === key ? "all" : key))}>
                {label}
              </Tag>
            );
          })}
        </div>
      </div>

      {fan}

      <div className="px-5 pb-[72px] sm:px-8 md:px-64">
        {projects.map((project, i) => {
          const matched = active === "all" || project.filterTags.includes(active);
          return (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className={`flex flex-col gap-1.5 border-t border-divider py-5 transition-[opacity,background-color] duration-300 hover:bg-accent-100 sm:flex-row sm:items-start sm:gap-6 sm:py-[26px] ${
                i === projects.length - 1 ? "border-b" : ""
              } ${matched ? "" : "opacity-30"} ${active !== "all" && matched ? "bg-accent-100" : ""}`}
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
          );
        })}
      </div>
    </>
  );
}
