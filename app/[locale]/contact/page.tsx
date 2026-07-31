import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { ContactForm } from "@/components/ContactForm";
import { CopyableText } from "@/components/CopyableText";
import { EyeFollowButton } from "@/components/EyeFollowButton";
import { InfoRow } from "@/components/InfoRow";
import { Nav } from "@/components/Nav";
import { contact } from "@/content/contact";

export async function generateMetadata() {
  const t = await getTranslations("Nav");
  return { title: t("contact") };
}

export default function ContactPage() {
  const t = useTranslations("Contact");

  return (
    <div>
      <Nav active="contact" showClock />

      <div className="grid items-start gap-12 px-5 sm:px-8 md:px-64 pb-12 pt-20 md:grid-cols-12">
        <div className="flex flex-col gap-[26px] md:col-span-7">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">{t("kicker")}</div>
          <h1 className="font-heading text-[36px] font-semibold leading-[1.04] tracking-[-0.012em] sm:text-[48px] md:text-[64px]">
            {t("headingLine1")}
            <br />
            {t("headingLine2")}
          </h1>
          <EyeFollowButton />
          <div className="max-w-[640px]">
            <InfoRow label={t("contactLabels.email")} value={<CopyableText text={contact.email} />} />
            <InfoRow label={t("contactLabels.tel")} value={<CopyableText text={contact.phone} />} />
            <InfoRow
              label={t("contactLabels.github")}
              value={
                <a href={contact.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {contact.github}
                </a>
              }
            />
            <InfoRow label={t("contactLabels.resume")} value={t("resumeValue")} borderBottom />
          </div>
        </div>
        <div className="md:col-span-5">
          <ContactForm />
        </div>
      </div>

      <div className="flex flex-col items-start gap-4 bg-accent-900 px-5 py-10 text-bg sm:px-8 sm:flex-row sm:items-baseline sm:justify-between md:px-64 md:py-14">
        <div className="font-heading text-[28px] font-semibold sm:text-[40px] md:text-[56px]">{t("ctaBand")}</div>
        <div className="font-mono text-[13px] opacity-75">© 2026 KIM JIHYE · Seoul, KR</div>
      </div>
    </div>
  );
}
