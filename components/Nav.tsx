import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { contact } from "@/content/contact";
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
  const locale = useLocale() as "ko" | "en";

  return (
    <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-divider px-5 py-3 sm:px-8 md:h-[72px] md:gap-8 md:px-64 md:py-0">
      <Link href="/" className="font-heading flex items-center gap-1.5 text-[21px]">
        <Image
          src="/header-logo-dark.png"
          alt=""
          width={763}
          height={593}
          className="hidden h-[21px] w-auto dark:block"
          priority
        />
        <Image
          src="/header-logo-light.png"
          alt=""
          width={763}
          height={593}
          className="block h-[21px] w-auto dark:hidden"
          priority
        />
        {t("brandName")}
      </Link>
      <div className="mr-auto flex gap-5 text-[17px] font-medium">
        {ITEMS.map((item) => (
          <span key={item.key} className={active === item.key ? "" : "text-accent-600"}>
            <Link href={item.href}>{t(item.key)}</Link>
          </span>
        ))}
      </div>
      <div className="flex items-center gap-3">
        {showThemeToggle && <ThemeToggle />}
        {showClock && (
          <span className="hidden sm:inline-flex">
            <SeoulClock />
          </span>
        )}
        {showLocaleToggle && <LocaleToggle />}
        {showResume && (
          <Button
            href="/resume.pdf"
            download={contact.resumeFilename[locale]}
            className="px-3 py-2 text-[13px] sm:px-5 sm:py-2.5 sm:text-[14.5px]"
          >
            {t("resume")}
          </Button>
        )}
      </div>
    </nav>
  );
}
