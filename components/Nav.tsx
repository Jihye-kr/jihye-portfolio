import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "./Button";
import { LocaleToggle } from "./LocaleToggle";
import { SeoulClock } from "./SeoulClock";
import { ThemeToggle } from "./ThemeToggle";

type NavKey = "home" | "work" | "info" | "contact";

const ITEMS: { key: NavKey; href: string }[] = [
  { key: "home", href: "/" },
  { key: "work", href: "/work" },
  { key: "info", href: "/about" },
  { key: "contact", href: "/contact" },
];

export function Nav({
  active,
  showClock = false,
  showLocaleToggle = false,
  showThemeToggle = false,
  showResume = false,
}: {
  active: NavKey;
  showClock?: boolean;
  showLocaleToggle?: boolean;
  showThemeToggle?: boolean;
  showResume?: boolean;
}) {
  const t = useTranslations("Nav");

  return (
    <nav className="flex h-[72px] items-center gap-8 border-b border-divider px-20">
      <Link href="/" className="font-heading text-[21px]">
        ./
      </Link>
      <div className="mr-auto flex gap-[5px] text-[14.5px]">
        {ITEMS.map((item, i) => (
          <span key={item.key} className={active === item.key ? "" : "text-accent-600"}>
            <Link href={item.href}>{t(item.key)}</Link>
            {i < ITEMS.length - 1 ? "," : ""}
          </span>
        ))}
      </div>
      {showClock && <SeoulClock />}
      {showLocaleToggle && <LocaleToggle />}
      {showThemeToggle && <ThemeToggle />}
      {showResume && (
        <Button href="/resume.pdf" download className="text-[14.5px]">
          {t("resume")}
        </Button>
      )}
    </nav>
  );
}
