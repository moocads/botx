import "server-only";
import type { Locale } from "@/i18n/routing";
import type { CatalogProductSlug } from "@/lib/product-routes";
import type {
  ProductFeature,
  ProductHighlight,
  ProductSpecification,
} from "./product-types";

type CatalogProductBlock =
  | { kind: "feature"; feature: ProductFeature }
  | { kind: "highlights"; highlights: ProductHighlight[] }
  | {
      kind: "specifications";
      title: string;
      image: string;
      description?: string;
      rows: ProductSpecification[];
    }
  | { kind: "notes"; notes: string[] };

export type CatalogProductContent = {
  title: string;
  lead: string;
  notice?: string;
  image: string;
  heroFit?: "contain";
  mobileImage?: string;
  video?: string;
  blocks: CatalogProductBlock[];
};

type CatalogBySlug = Record<CatalogProductSlug, CatalogProductContent>;

const catalogByLocale = {
  en: () => import("@/messages/catalog-products/en.json"),
  zh: () => import("@/messages/catalog-products/zh.json"),
  fr: () => import("@/messages/catalog-products/fr.json"),
};

export async function getCatalogProduct(locale: Locale, slug: CatalogProductSlug) {
  const { default: products } = await catalogByLocale[locale]();
  return (products as CatalogBySlug)[slug];
}
