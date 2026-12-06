import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import type { ProductDetailHref } from "@/lib/product-routes";

interface ProductCardProps {
  category: string;
  description: string;
  href: ProductDetailHref;
  image: string;
  imageAlt: string;
  linkLabel: string;
  locale: Locale;
  name: string;
  price: string;
}

export function ProductCard({
  category,
  description,
  href,
  image,
  imageAlt,
  linkLabel,
  locale,
  name,
  price,
}: ProductCardProps) {
  const content = (
    <>
      <div className="relative aspect-[4/3] overflow-hidden bg-white dark:bg-neutral-800">
        <Image
          alt={imageAlt}
          className=" object-contain"
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
          src={image}
        />
      </div>
      <div className="p-8">
        <p className="text-sm font-semibold tracking-wider text-primary uppercase">{category}</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">{name}</h2>
        <p className="mt-2 text-sm font-light tracking-tight">
          {price}</p>
        <p className="mt-3 min-h-14 text-base leading-6 text-muted-foreground">{description}</p>
        <span className="mt-3 inline-flex items-center gap-2 font-medium text-primary">
          {linkLabel}
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
          />
        </span>
      </div>
    </>
  );

  return (
    <article className="group h-full overflow-hidden rounded-2xl border bg-card transition-colors duration-300 ease-out hover:border-primary/30">
      <Link
        href={href}
        locale={locale === routing.defaultLocale ? undefined : locale}
        aria-label={`${linkLabel}: ${name}`}
        className="block h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        {content}
      </Link>
    </article>
  );
}
