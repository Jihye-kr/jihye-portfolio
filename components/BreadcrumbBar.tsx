import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function BreadcrumbBar({ projectName }: { projectName: string }) {
  const t = useTranslations("Project");
  return (
    <div className="border-b border-divider px-5 sm:px-8 md:px-20 py-[18px] font-mono text-[12.5px] text-accent-600">
      <Link href="/work">{t("backTo")}</Link> {projectName}
    </div>
  );
}
