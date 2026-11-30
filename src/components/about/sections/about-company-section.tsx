import { getTranslations } from "next-intl/server";
import { BadgeCheck, LifeBuoy, Presentation, type LucideIcon } from "lucide-react";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import type { Locale } from "@/i18n/routing";

const SERVICES: { key: "understand" | "demonstrate" | "support"; icon: LucideIcon }[] = [
  { key: "understand", icon: BadgeCheck },
  { key: "demonstrate", icon: Presentation },
  { key: "support", icon: LifeBuoy },
];

export async function AboutCompanySection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "About.company" });

  return (
    <Section containerClassName="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
      <Reveal direction="left">
        <p className="text-sm font-semibold tracking-widest text-primary uppercase">{t("label")}</p>
        <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
          {t("title")}
        </h2>
        <div className="mt-8 flex max-w-xl flex-col gap-6 text-lg leading-8 text-muted-foreground">
          <p>{t("intro")}</p>
          <p>{t("details")}</p>
        </div>
      </Reveal>

      <Reveal direction="right">
        <div className="border-t">
          {SERVICES.map(({ key, icon: Icon }) => (
            <article key={key} className="grid grid-cols-[2rem_1fr] gap-6 border-b py-8">
              <Icon aria-hidden="true" className="size-7 text-primary" strokeWidth={1.6} />
              <div>
                <h3 className="text-xl font-semibold">{t(`services.${key}.title`)}</h3>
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
