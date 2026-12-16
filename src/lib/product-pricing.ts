import type { CatalogProductSlug } from "@/lib/product-routes";

export const productPrices = {
  gt7: 84900,
  gt5: 55900,
  gt3: 41900,
  mp2000: 49900,
  mt1: 22400,
  mt1Max: 27900,
  mt1Vac: 25200,
  d5: null,
  sh1: 4900,
  et1: 17800,
  t150: null,
  t300: 24900,
  t600: 32900,
  t600Underride: null,
  bg1: 37799,
  bg1Pro: 41999,
  cc1: 27890,
  cc1Pro: 33599,
  d9: null,
  bellaBotPro: 17900,
  puduBot2: 9899,
  flashBotMax: null,
  cc1ProDisc: null,
  d5W: null,
  flashBotArm: null,
  d7: null,
  kettyBotPro: null,
  bellaBot: null,
  tomoSSeries: null,
} as const;

export type ProductId = keyof typeof productPrices;
export const productIds = Object.keys(productPrices) as ProductId[];

export const catalogProductPriceIds: Record<
  CatalogProductSlug,
  readonly ProductId[]
> = {
  mp2000: ["mp2000"],
  mt1: ["mt1"],
  "mt1-max": ["mt1Max"],
  "mt1-vac": ["mt1Vac"],
  d5: ["d5"],
  sh1: ["sh1"],
  t150: ["t150"],
  t300: ["t300"],
  t600: ["t600"],
  "t600-underride": ["t600Underride"],
  "pudu-bg1-series": ["bg1", "bg1Pro"],
  cc1: ["cc1"],
  "cc1-pro": ["cc1Pro"],
  d9: ["d9"],
  "bellabot-pro": ["bellaBotPro"],
  pudubot2: ["puduBot2"],
  "flashbot-max": ["flashBotMax"],
  "cc1-pro-disc": ["cc1ProDisc"],
  "d5-w": ["d5W"],
  "flashbot-arm": ["flashBotArm"],
  d7: ["d7"],
  "kettybot-pro": ["kettyBotPro"],
  bellabot: ["bellaBot"],
  "tomo-s-series": ["tomoSSeries"],
};

const cadNumberFormatter = new Intl.NumberFormat("en-CA", {
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
  useGrouping: true,
});

export function formatProductPrice(
  productId: ProductId,
  contactLabel: string,
) {
  const price = productPrices[productId];
  return price === null
    ? contactLabel
    : `CA$${cadNumberFormatter.format(price)}`;
}
