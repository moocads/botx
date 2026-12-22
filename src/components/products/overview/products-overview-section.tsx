import { Tabs } from "@base-ui/react/tabs";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import type { Locale } from "@/i18n/routing";
import { breadcrumbSchema, JsonLd, localizedUrl, webPageSchema } from "@/lib/localized-metadata";
import {
  formatProductPrice,
  type ProductId,
} from "@/lib/product-pricing";
import { bg1ModelImages, type ProductDetailHref } from "@/lib/product-routes";
import { ProductCard } from "./product-card";

const CATEGORY_TABS = [
  "all",
  "floorCleaning",
  "sweeping",
  "humanoid",
  "mowers",
  "delivery",
  "industrial",
] as const;

type ProductCategory = Exclude<(typeof CATEGORY_TABS)[number], "all">;

interface ProductOverview {
  category: ProductCategory;
  href: ProductDetailHref;
  id: ProductId;
  image: string;
}

const PRODUCTS: ProductOverview[] = [
  {
    id: "gt7",
    category: "mowers",
    image: "https://cdn.pudutech.com/nav_product_GT_7_92ade305c7.png",
    href: "/products/gt7",
  },
  {
    id: "gt5",
    category: "mowers",
    image: "https://cdn.pudutech.com/nav_product_GT_5_e79d4bbe68.png",
    href: "/products/gt5",
  },
  {
    id: "gt3",
    category: "mowers",
    image: "https://cdn.pudutech.com/nav_product_GT_3_40172b6e41.png",
    href: "/products/gt3",
  },
  {
    id: "mp2000",
    category: "industrial",
    image: "https://cdn.pudutech.com/nav_product_PUDU_MP_2000_a38b87e9ee.png",
    href: "/products/mp2000",
  },
  { id: "mt1", category: "sweeping", image: "https://cdn.pudutech.com/nav_product_mt_9d40c8e237.webp", href: "/products/mt1" },
  { id: "mt1Max", category: "sweeping", image: "https://cdn.pudutech.com/nav_MT_1_Max_c1c3a6b01b.png", href: "/products/mt1-max" },
  { id: "mt1Vac", category: "sweeping", image: "https://cdn.pudutech.com/nav_MT_1_Vac_ad6172aa60.png", href: "/products/mt1-vac" },
  { id: "d5", category: "humanoid", image: "https://cdn.pudutech.com/nav_00c28dafe0.png", href: "/products/d5" },
  { id: "sh1", category: "floorCleaning", image: "https://cdn.pudutech.com/nav_product_1_18f2507db0.png", href: "/products/sh1" },
  {
    id: "et1",
    category: "floorCleaning",
    image: "https://cdn.pudutech.com/nav_product_ET_1_f076d0b893.png",
    href: "/products/et1",
  },
  { id: "t150", category: "industrial", image: "https://cdn.pudutech.com/nav_product_T150_b09ac8e95b.png", href: "/products/t150" },
  { id: "t300", category: "industrial", image: "https://cdn.pudutech.com/nav_product_0dd9c73f5a.png", href: "/products/t300" },
  { id: "t600", category: "industrial", image: "https://cdn.pudutech.com/nav_product_T600_536ed98413.png", href: "/products/t600" },
  { id: "t600Underride", category: "industrial", image: "https://cdn.pudutech.com/nav_T600_09c8d0b9bb.png", href: "/products/t600-underride" },
  { id: "bg1", category: "floorCleaning", image: bg1ModelImages.bg1, href: "/products/pudu-bg1-series" },
  { id: "bg1Pro", category: "floorCleaning", image: bg1ModelImages.bg1Pro, href: "/products/pudu-bg1-series" },
  { id: "cc1", category: "floorCleaning", image: "https://cdn.pudutech.com/C7_puducc1_1f5b17c79f.png", href: "/products/cc1" },
  { id: "cc1Pro", category: "floorCleaning", image: "https://cdn.pudutech.com/nav_product_cc1_Pro_7de75f36ae.png", href: "/products/cc1-pro" },
  { id: "d9", category: "humanoid", image: "https://cdn.pudutech.com/pudu_d9_product_portrait_2026_11_31013b3c2e.png", href: "/products/d9" },
  { id: "bellaBotPro", category: "delivery", image: "https://cdn.pudutech.com/nav_product_bella_pro_816bfa936e.png", href: "/products/bellabot-pro" },
  { id: "puduBot2", category: "delivery", image: "https://cdn.pudutech.com/nav_product_pudubot2_478d35cdae.png", href: "/products/pudubot2" },
  { id: "flashBotMax", category: "delivery", image: "https://cdn.pudutech.com/nav_flashbot_new_e3c621b5fd.png", href: "/products/flashbot-max" },
  { id: "cc1ProDisc", category: "floorCleaning", image: "https://cdn.pudutech.com/nav_product_CC_1_Pro_Disc_cv_e30ac678dd.png", href: "/products/cc1-pro-disc" },
  { id: "d5W", category: "humanoid", image: "https://cdn.pudutech.com/PUDU_D5_W_f7d5d1671d.png", href: "/products/d5-w" },
  { id: "flashBotArm", category: "humanoid", image: "https://cdn.pudutech.com/nav_product_flashbot_arm_58961abf05.png", href: "/products/flashbot-arm" },
  { id: "d7", category: "humanoid", image: "https://cdn.pudutech.com/PUDU_D7_712b72b688.webp", href: "/products/d7" },
  { id: "kettyBotPro", category: "delivery", image: "https://cdn.pudutech.com/nav_product_kettybotpro_64d5202d1a.png", href: "/products/kettybot-pro" },
  { id: "bellaBot", category: "delivery", image: "https://cdn.pudutech.com/nav_product_bellabot_f807eb57b5.png", href: "/products/bellabot" },
  { id: "tomoSSeries", category: "mowers", image: "https://www.puduhome.com/cdn/shop/files/pudu_tomo_s_series_social_share.jpg?v=1793606156", href: "/products/tomo-s-series" },
];

export async function ProductsOverviewSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Products" });
  const breadcrumb = breadcrumbSchema(locale, "/products", t("hero.label"));
  const page = webPageSchema({
    locale,
    pathname: "/products",
    title: t("hero.title"),
    description: t("hero.description"),
    type: "CollectionPage",
  });
  const itemList = {
    "@type": "ItemList",
    "@id": `${page.url}#products`,
    numberOfItems: PRODUCTS.length,
    itemListElement: PRODUCTS.map(({ id, href }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: t(`products.${id}.name`),
      url: localizedUrl(href, locale),
    })),
  };

  const cards = PRODUCTS.map((product) => ({
    category: product.category,
    element: (
      <Reveal className="h-full" key={product.id}>
        <ProductCard
          category={t(`products.${product.id}.category`)}
          description={t(`products.${product.id}.description`)}
          href={product.href}
          image={product.image}
          imageAlt={t(`products.${product.id}.imageAlt`)}
          linkLabel={t("viewProduct")}
          locale={locale}
          name={t(`products.${product.id}.name`)}
          price={formatProductPrice(product.id, t("contactForPrice"))}
        />
      </Reveal>
    ),
  }));

  return (
    <section className="bg-muted pb-16">
      <JsonLd nodes={[
        { ...page, breadcrumb: { "@id": breadcrumb["@id"] }, mainEntity: { "@id": itemList["@id"] } },
        breadcrumb,
        itemList,
      ]} />
      <Tabs.Root defaultValue="all">
        <div className="border-b bg-background">
          <Container>
            <Tabs.List
              aria-label={t("categoryTabs.label")}
              className="flex gap-4 overflow-x-auto overscroll-x-contain sm:gap-6"
            >
              {CATEGORY_TABS.map((category) => (
                <Tabs.Tab
                  key={category}
                  value={category}
                  className="shrink-0 cursor-pointer border-b-2 border-transparent py-4 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring data-active:border-primary data-active:text-primary"
                >
                  {t(`categoryTabs.${category}`)}
                </Tabs.Tab>
              ))}
            </Tabs.List>
          </Container>
        </div>
        <Container className="pt-16">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-sm font-semibold tracking-widest text-primary uppercase">
                {t("hero.label")}
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                {t("hero.title")}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
                {t("hero.description")}
              </p>
            </div>
          </Reveal>

          {CATEGORY_TABS.map((category) => (
            <Tabs.Panel
              key={category}
              value={category}
              className="mt-16 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                {cards
                  .filter((card) => category === "all" || card.category === category)
                  .map((card) => card.element)}
              </div>
            </Tabs.Panel>
          ))}
        </Container>
      </Tabs.Root>
    </section>
  );
}
