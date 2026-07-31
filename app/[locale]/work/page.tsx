import { useLocale, useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { MotionTilesFan } from "@/components/MotionTilesFan";
import { Nav } from "@/components/Nav";
import { WorkFilterList } from "@/components/WorkFilterList";
import { projects, workFan } from "@/content/projects";

export async function generateMetadata() {
  const t = await getTranslations("Nav");
  return { title: t("work") };
}

export default function WorkPage() {
  const t = useTranslations("Work");
  const locale = useLocale() as "ko" | "en";

  return (
    <div>
      <Nav active="work" showClock showLocaleToggle />

      <WorkFilterList
        title={t("title")}
        filters={t.raw("filters")}
        projects={projects}
        locale={locale}
        fan={<MotionTilesFan tiles={workFan} locale={locale} />}
      />
    </div>
  );
}
