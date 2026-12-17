import { getTranslations } from "next-intl/server";
import { ArrowRight, BadgeCheck, HeartPulse, Wrench, type LucideIcon } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/layout/section";
import { siteConfig } from "@/lib/site-config";

const SERVICES: { key: "selection" | "deployment" | "support"; icon: LucideIcon }[] = [
  { key: "selection", icon: BadgeCheck },
  { key: "deployment", icon: Wrench },
  { key: "support", icon: HeartPulse },
];

export async function WhyBotxSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "WhyBotx" });
  return (
    <Section id="about" containerClassName="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
      <Reveal direction="left">
        <div className="lg:sticky lg:top-32">
          <p className="mb-3 text-sm font-semibold tracking-widest text-primary uppercase">{t("label")}</p>
          <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
            {t("description", { company: siteConfig.legalName })}
          </p>
          <Link
            href={siteConfig.bookDemoPath}
            locale={locale === routing.defaultLocale ? undefined : locale}
            className="mt-8 inline-flex items-center gap-2 font-medium text-primary"
          >
            {t("cta")}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </Reveal>
      <Reveal direction="right">
        <div>
          {SERVICES.map(({ key, icon: Icon }) => (
            <article key={key} className="grid grid-cols-[2rem_1fr] gap-6 border-b py-8">
              <Icon aria-hidden="true" className="size-7 text-primary" strokeWidth={1.6} />
              <div>
                <h2 className="text-xl font-semibold">{t(`services.${key}.title`)}</h2>
                <p className="mt-3 leading-7 text-muted-foreground">
                  {t(`services.${key}.description`)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
