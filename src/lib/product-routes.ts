export const catalogProductSlugs = [
  "mp2000",
  "mt1",
  "mt1-max",
  "mt1-vac",
  "d5",
  "sh1",
  "t150",
  "t300",
  "t600",
  "t600-underride",
  "pudu-bg1-series",
  "cc1",
  "cc1-pro",
  "d9",
  "bellabot-pro",
  "pudubot2",
  "flashbot-max",
  "cc1-pro-disc",
  "d5-w",
  "flashbot-arm",
  "d7",
  "kettybot-pro",
  "bellabot",
  "tomo-s-series",
] as const;

export type CatalogProductSlug = (typeof catalogProductSlugs)[number];
export const dedicatedProductSlugs = ["gt7", "gt5", "gt3", "et1"] as const;
export type ProductDetailHref = `/products/${CatalogProductSlug | (typeof dedicatedProductSlugs)[number]}`;

export const bg1ModelImages = {
  bg1: "https://cdn.pudutech.com/nav_product_BG_1_1_940b41c677.png",
  bg1Pro: "https://cdn.pudutech.com/nav_product_BG_1_Pro_1_b196fdb002.png",
};

export function isCatalogProductSlug(value: string): value is CatalogProductSlug {
  return catalogProductSlugs.some((slug) => slug === value);
}
