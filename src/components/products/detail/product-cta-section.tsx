import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/layout/section";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

type ProductCtaSectionProps = {
  bookDemoLabel: string;
  description: string;
  locale?: Locale;
  title: string;
};

export function ProductCtaSection({
  bookDemoLabel,
  description,
  locale,
  title,
}: ProductCtaSectionProps) {
  return (
    <Section id="contact" className="bg-brand-700 text-white dark:bg-brand-900">
      <Reveal>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">{description}</p>
          </div>
          <Link
            href={siteConfig.bookDemoPath}
            locale={locale === routing.defaultLocale ? undefined : locale}
            className={buttonVariants({ variant: "light", size: "lg", className: "self-start lg:self-auto" })}
          >
            {bookDemoLabel}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </Reveal>
    </Section>
  );
}
