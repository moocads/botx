import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/layout/section";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export async function CtaSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "HomeCta" });
  const common = await getTranslations({ locale, namespace: "Common" });
  return (
    <Section id="contact" className="bg-brand-700 text-white dark:bg-brand-900">
      <Reveal>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
              {t("title")}
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">{t("description")}</p>
          </div>
          <a
            href={siteConfig.contactUrl}
            className={buttonVariants({ variant: "light", size: "lg", className: "self-start lg:self-auto" })}
          >
            {common("bookDemo")}
            <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
