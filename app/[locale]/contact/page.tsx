import { useTranslations } from "next-intl";
import { ContactForm } from "@/components/ContactForm";
import { EyeFollowButton } from "@/components/EyeFollowButton";
import { InfoRow } from "@/components/InfoRow";
import { Nav } from "@/components/Nav";
import { contact } from "@/content/contact";

export default function ContactPage() {
  const t = useTranslations("Contact");

  return (
    <div>
      <Nav active="contact" showClock />

      <div className="grid items-start gap-12 px-20 pb-12 pt-20 md:grid-cols-12">
        <div className="flex flex-col gap-[26px] md:col-span-7">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">{t("kicker")}</div>
          <h1 className="font-heading text-[48px] font-semibold leading-[1.04] tracking-[-0.012em] md:text-[64px]">
            {t("headingLine1")}
            <br />
            {t("headingLine2")}
          </h1>
          <EyeFollowButton />
          <div className="max-w-[640px]">
            <InfoRow label={t("contactLabels.email")} value={contact.email} />
            <InfoRow label={t("contactLabels.tel")} value={contact.phone} />
            <InfoRow label={t("contactLabels.github")} value={contact.github} />
            <InfoRow label={t("contactLabels.resume")} value={t("resumeValue")} borderBottom />
          </div>
        </div>
        <div className="md:col-span-5">
          <ContactForm />
        </div>
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-4 bg-accent-900 px-20 py-14 text-bg">
        <div className="font-heading text-[40px] font-semibold md:text-[56px]">{t("ctaBand")}</div>
        <div className="font-mono text-[13px] opacity-75">© 2026 KIM JIHYE · Seoul, KR</div>
      </div>
    </div>
  );
}
