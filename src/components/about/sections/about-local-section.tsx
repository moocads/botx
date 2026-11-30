import { getTranslations } from "next-intl/server";
import { CheckCircle2, MapPinned, ShieldCheck, Wrench, type LucideIcon } from "lucide-react";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import type { Locale } from "@/i18n/routing";

const CAPABILITIES: { key: "assessment" | "training" | "service"; icon: LucideIcon }[] = [
  { key: "assessment", icon: MapPinned },
  { key: "training", icon: CheckCircle2 },
  { key: "service", icon: Wrench },
];

export async function AboutLocalSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "About.local" });

  return (
    <Section containerClassName="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-16">
      <Reveal direction="left">
        <div className="rounded-2xl bg-brand-700 p-8 text-white dark:bg-brand-900">
          <ShieldCheck aria-hidden="true" className="size-10 text-brand-200" strokeWidth={1.5} />
          <p className="mt-8 text-sm font-semibold tracking-widest text-brand-200 uppercase">
            {t("eyebrow")}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-6 text-lg leading-8 text-white/75">{t("description")}</p>
        </div>
      </Reveal>

      <Reveal direction="right">
        <div className="grid grid-cols-1 gap-3">
          {CAPABILITIES.map(({ key, icon: Icon }) => (
            <article key={key} className="grid grid-cols-[2rem_1fr] gap-6 rounded-xl border p-6">
              <Icon aria-hidden="true" className="size-7 text-primary" strokeWidth={1.6} />
              <div>
                <h3 className="text-lg font-semibold">{t(`capabilities.${key}.title`)}</h3>
                <p className="mt-2 leading-7 text-muted-foreground">
                  {t(`capabilities.${key}.description`)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
