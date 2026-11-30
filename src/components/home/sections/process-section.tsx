import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { STAGGER_CHILDREN } from "@/lib/motion";

const STEP_KEYS = ["assess", "deploy", "support"] as const;

export async function ProcessSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "Process" });
  return (
    <Section className="border-t">
      <SectionHeading label={t("label")} title={t("title")} className="mb-12" />
      <div className="grid grid-cols-1 overflow-hidden rounded-xl border md:grid-cols-3">
        {STEP_KEYS.map((key, index) => (
          <Reveal key={key} delay={index * STAGGER_CHILDREN} className="h-full">
            <article className="h-full border-b p-8 last:border-b-0 md:border-r md:border-b-0 md:last:border-r-0">
              <p className="text-sm font-semibold text-primary">0{index + 1}</p>
              <h3 className="mt-6 text-xl font-semibold">{t(`steps.${key}.title`)}</h3>
              <p className="mt-3 leading-7 text-muted-foreground">{t(`steps.${key}.description`)}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
