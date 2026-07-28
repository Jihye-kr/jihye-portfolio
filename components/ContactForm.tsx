"use client";

import { useTranslations } from "next-intl";
import { Button } from "./Button";

const fieldClass =
  "border border-divider bg-transparent px-3 py-2.5 text-[15px] text-text outline-none focus:border-accent";

export function ContactForm() {
  const t = useTranslations("Contact.form");

  return (
    <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
      <label className="flex flex-col gap-1.5 text-[13px] text-accent-600">
        {t("name")}
        <input className={fieldClass} placeholder={t("namePlaceholder")} />
      </label>
      <label className="flex flex-col gap-1.5 text-[13px] text-accent-600">
        {t("email")}
        <input type="email" className={fieldClass} placeholder={t("emailPlaceholder")} />
      </label>
      <label className="flex flex-col gap-1.5 text-[13px] text-accent-600">
        {t("message")}
        <textarea className={`${fieldClass} h-[150px] resize-none`} placeholder={t("messagePlaceholder")} />
      </label>
      <Button type="submit" className="w-full justify-center">
        {t("submit")}
      </Button>
    </form>
  );
}
