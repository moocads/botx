import { CalendarDays, CheckCircle2, Clock3 } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { BookDemoForm } from "@/components/book-demo/book-demo-form";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import type { Locale } from "@/i18n/routing";

const PRODUCT_IDS = [
  "gt7",
  "gt5",
  "gt3",
  "mp2000",
  "mt1",
  "mt1Max",
  "mt1Vac",
  "d5",
  "sh1",
  "et1",
  "t150",
  "t300",
  "t600",
  "t600Underride",
  "bg1",
  "bg1Pro",
  "cc1",
  "cc1Pro",
] as const;

const BENEFITS = [
  { key: "product", icon: CheckCircle2 },
  { key: "duration", icon: Clock3 },
  { key: "availability", icon: CalendarDays },
] as const;

export async function BookDemoSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "BookDemo" });
  const productTranslations = await getTranslations({ locale, namespace: "Products.products" });
  const products = PRODUCT_IDS.map((id) => ({
    value: id,
    label: productTranslations(`${id}.name`),
  }));

  return (
    <Section className="bg-muted" containerClassName="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
      <Reveal direction="left" className="lg:col-span-5">
        <div className="lg:sticky lg:top-32">
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            {t("title")}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">{t("description")}</p>

          <ul className="mt-8 flex max-w-xl flex-col gap-4">
            {BENEFITS.map(({ key, icon: Icon }) => (
              <li key={key} className="flex items-start gap-3">
                <span className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700 dark:bg-brand-950 dark:text-brand-300">
                  <Icon aria-hidden="true" className="size-4" />
                </span>
                <div>
                  <h3 className="font-semibold">{t(`benefits.${key}.title`)}</h3>
                  <p className="mt-1 leading-7 text-muted-foreground">{t(`benefits.${key}.description`)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal direction="right" className="lg:col-span-7">
        <div className="rounded-2xl border bg-card p-6 shadow-soft sm:p-8">
          <BookDemoForm products={products} />
        </div>
      </Reveal>
    </Section>
  );
}
