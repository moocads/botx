import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import type { ProductDetailHref } from "@/lib/product-routes";

type FeaturedProductCardProps = {
  name: string;
  category: string;
  description: string;
  href: ProductDetailHref;
  locale: Locale;
  linkLabel: string;
  video: string;
};

export function FeaturedProductCard({
  name,
  category,
  description,
  href,
  locale,
  linkLabel,
  video,
}: FeaturedProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-xl bg-card shadow-soft transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-soft-lg">
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <video
          autoPlay
          aria-hidden="true"
          loop
          muted
          playsInline
          preload="metadata"
          className="size-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
        >
          <source src={video} type="video/mp4" />
          {name}
        </video>
      </div>
      <div className="p-8">
        <p className="text-sm font-semibold tracking-wider text-primary uppercase">{category}</p>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight">{name}</h3>
        <p className="mt-4 leading-7 text-muted-foreground">{description}</p>
        <Link
          href={href}
          locale={locale === routing.defaultLocale ? undefined : locale}
          className="mt-6 inline-flex items-center gap-2 font-medium text-primary"
        >
          {linkLabel}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </article>
  );
}
