import Image from "next/image";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { STAGGER_CHILDREN } from "@/lib/motion";
import type { ProductHighlight } from "./product-types";

type ProductHighlightsSectionProps = {
  description?: string;
  highlights: ProductHighlight[];
  label?: string;
  title?: string;
};

export function ProductHighlightsSection({
  description,
  highlights,
  label,
  title,
}: ProductHighlightsSectionProps) {
  return (
    <Section id="overview" className="bg-muted">
      {title ? (
        <SectionHeading
          label={label ?? ""}
          title={title}
          description={description}
          centered
          className="mb-12"
        />
      ) : null}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((highlight, index) => (
          <Reveal key={highlight.title} delay={index * STAGGER_CHILDREN} className="h-full">
            <article className="h-full rounded-xl bg-card p-6 shadow-soft transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-soft-lg">
              <div className="grid size-20 place-items-center rounded-lg bg-primary dark:bg-brand-950">
                <Image
                  alt=""
                  aria-hidden="true"
                  height={40}
                  src={highlight.icon}
                  unoptimized
                  width={60}
                  className="h-10 w-auto"
                />
              </div>
              <h3 className="mt-6 text-lg font-semibold">{highlight.title}</h3>
              {highlight.description ? (
                <p className="mt-3 leading-7 text-muted-foreground">{highlight.description}</p>
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
