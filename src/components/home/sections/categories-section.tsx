import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { STAGGER_CHILDREN } from "@/lib/motion";

const CATEGORY_KEYS = ["delivery", "cleaning", "industrial", "groundskeeping"] as const;

export async function CategoriesSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Categories" });
  return (
    <Section id="products">
      <SectionHeading label={t("label")} title={t("title")} className="mb-12" />
      <div className="grid grid-cols-1 border-t md:grid-cols-2">
        {CATEGORY_KEYS.map((key, index) => (
          <Reveal key={key} delay={index * STAGGER_CHILDREN}>
            <Link
              href="/#featured-robots"
              locale={locale === routing.defaultLocale ? undefined : locale}
              className="group grid min-h-44 grid-cols-[1fr_auto] gap-6 border-b p-8 transition-colors duration-300 hover:bg-muted md:odd:border-r"
            >
              <span>
                <strong className="text-xl font-semibold">{t(`items.${key}.name`)}</strong>
                <span className="mt-3 block max-w-sm leading-7 text-muted-foreground">
                  {t(`items.${key}.description`)}
                </span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="size-5 text-primary transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
