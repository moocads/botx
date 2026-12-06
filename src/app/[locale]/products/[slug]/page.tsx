import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { getCatalogProduct } from "@/components/products/detail/catalog-product-content";
import { CatalogProductPage } from "@/components/products/detail/catalog-product-page";
import { routing } from "@/i18n/routing";
import { createLocalizedMetadata } from "@/lib/localized-metadata";
import { catalogProductSlugs, isCatalogProductSlug } from "@/lib/product-routes";

type ProductPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return catalogProductSlugs.map((slug) => ({ slug }));
}

async function getProductParams(params: ProductPageProps["params"]) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale) || !isCatalogProductSlug(slug)) {
    notFound();
  }
  return { locale, slug };
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { locale, slug } = await getProductParams(params);
  const product = await getCatalogProduct(locale, slug);
  return createLocalizedMetadata({
    locale,
    pathname: `/products/${slug}`,
    title: product.title,
    description: product.lead,
  });
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { locale, slug } = await getProductParams(params);
  setRequestLocale(locale);
  const product = await getCatalogProduct(locale, slug);
  return <CatalogProductPage locale={locale} product={product} slug={slug} />;
}
