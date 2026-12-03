import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/layout/section";
import { cn } from "@/lib/utils";
import type { ProductSpecification } from "./product-types";

type ProductSpecificationsSectionProps = {
  caption: string;
  description: string;
  image: string;
  imageAlt: string;
  label: string;
  preserveLineBreaks?: boolean;
  specifications: ProductSpecification[];
  title: string;
};

export function ProductSpecificationsSection({
  caption,
  description,
  image,
  imageAlt,
  label,
  preserveLineBreaks,
  specifications,
  title,
}: ProductSpecificationsSectionProps) {
  return (
    <Section className="bg-muted">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal direction="left">
          <div>
            {label ? (
              <p className="mb-3 text-sm font-semibold tracking-widest text-primary uppercase">
                {label}
              </p>
            ) : null}
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
            {description ? (
              <p className="mt-6 text-lg leading-8 text-muted-foreground">{description}</p>
            ) : null}
            <div className="relative mt-8 aspect-square max-w-md">
              <Image
                alt={imageAlt}
                fill
                sizes="(max-width: 1024px) 80vw, 40vw"
                src={image}
                className="object-contain"
              />
            </div>
          </div>
        </Reveal>
        <Reveal direction="right">
          <div className="overflow-hidden rounded-xl border bg-card">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">{caption}</caption>
              <tbody>
                {specifications.map(([label, value], index) => (
                  <tr key={`${label}-${index}`} className="border-b last:border-b-0">
                    <th scope="row" className="w-2/5 p-4 align-top text-sm font-semibold">
                      {label}
                    </th>
                    <td className={cn("p-4 text-sm leading-4 text-muted-foreground", preserveLineBreaks && "whitespace-pre-line")}>
                      {value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
