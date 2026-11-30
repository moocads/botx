import { getTranslations } from "next-intl/server";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import type { Locale } from "@/i18n/routing";

const METRICS = ["robots", "countries"] as const;

export async function AboutProofSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "About.proof" });

  return (
    <Section className="bg-muted">
      <Reveal>
        <p className="text-sm font-semibold tracking-widest text-primary uppercase">{t("label")}</p>
        <div className="mt-3 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            {t("title")}
          </h2>
          <p className="max-w-xl text-lg leading-8 text-muted-foreground">{t("description")}</p>
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-12 grid grid-cols-1 border-t md:grid-cols-2">
          {METRICS.map((key) => (
            <article key={key} className="border-b py-12 md:first:border-r md:odd:pr-12 md:even:pl-12">
              <p className="text-5xl font-semibold tracking-tight text-primary sm:text-6xl">
                {t(`metrics.${key}.value`)}
              </p>
              <h3 className="mt-6 text-xl font-semibold">{t(`metrics.${key}.title`)}</h3>
              <p className="mt-3 max-w-lg leading-7 text-muted-foreground">
                {t(`metrics.${key}.description`)}
              </p>
            </article>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
