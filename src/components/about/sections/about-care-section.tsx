import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import type { Locale } from "@/i18n/routing";
import { siteConfig } from "@/lib/site-config";

export async function AboutCareSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "About.care" });

  return (
    <Section className="bg-brand-700 text-white dark:bg-brand-900">
      <Reveal>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-widest text-brand-200 uppercase">
              {t("label")}
            </p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
              {t("title")}
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">{t("description")}</p>
          </div>
          <Link
            href={siteConfig.bookDemoPath}
            locale={locale === routing.defaultLocale ? undefined : locale}
            className={buttonVariants({ variant: "light", size: "lg", className: "self-start lg:self-auto" })}
          >
            {t("cta")}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </Reveal>
    </Section>
  );
}
