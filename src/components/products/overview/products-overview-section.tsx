import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import type { Locale } from "@/i18n/routing";
import { ProductCard } from "./product-card";

type ProductId =
  | "gt7"
  | "gt5"
  | "gt3"
  | "mp2000"
  | "mt1"
  | "mt1Max"
  | "mt1Vac"
  | "d5"
  | "sh1"
  | "et1"
  | "t150"
  | "t300"
  | "t600"
  | "t600Underride"
  | "bg1"
  | "bg1Pro"
  | "cc1"
  | "cc1Pro";

interface ProductOverview {
  href?: "/products/gt7" | "/products/gt5" | "/products/gt3" | "/products/et1";
  id: ProductId;
  image: string;
}

const PRODUCTS: ProductOverview[] = [
  {
    id: "gt7",
    image: "https://cdn.pudutech.com/nav_product_GT_7_92ade305c7.png",
    href: "/products/gt7",
  },
  {
    id: "gt5",
    image: "https://cdn.pudutech.com/nav_product_GT_5_e79d4bbe68.png",
    href: "/products/gt5",
  },
  {
    id: "gt3",
    image: "https://cdn.pudutech.com/nav_product_GT_3_40172b6e41.png",
    href: "/products/gt3",
  },
  {
    id: "mp2000",
    image: "https://cdn.pudutech.com/nav_product_PUDU_MP_2000_a38b87e9ee.png",
  },
  { id: "mt1", image: "https://cdn.pudutech.com/nav_product_mt_9d40c8e237.webp" },
  { id: "mt1Max", image: "https://cdn.pudutech.com/nav_MT_1_Max_c1c3a6b01b.png" },
  { id: "mt1Vac", image: "https://cdn.pudutech.com/nav_MT_1_Vac_ad6172aa60.png" },
  { id: "d5", image: "https://cdn.pudutech.com/nav_00c28dafe0.png" },
  { id: "sh1", image: "https://cdn.pudutech.com/nav_product_1_18f2507db0.png" },
  {
    id: "et1",
    image: "https://cdn.pudutech.com/nav_product_ET_1_f076d0b893.png",
    href: "/products/et1",
  },
  { id: "t150", image: "https://cdn.pudutech.com/nav_product_T150_b09ac8e95b.png" },
  { id: "t300", image: "https://cdn.pudutech.com/nav_product_0dd9c73f5a.png" },
  { id: "t600", image: "https://cdn.pudutech.com/nav_product_T600_536ed98413.png" },
  { id: "t600Underride", image: "https://cdn.pudutech.com/nav_T600_09c8d0b9bb.png" },
  { id: "bg1", image: "https://cdn.pudutech.com/nav_product_BG_1_1_940b41c677.png" },
  { id: "bg1Pro", image: "https://cdn.pudutech.com/nav_product_BG_1_Pro_1_b196fdb002.png" },
  { id: "cc1", image: "https://cdn.pudutech.com/C7_puducc1_1f5b17c79f.png" },
  { id: "cc1Pro", image: "https://cdn.pudutech.com/nav_product_cc1_Pro_7de75f36ae.png" },
];

export async function ProductsOverviewSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Products" });

  return (
    <section className="bg-muted py-16">
      <Container>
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

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((product) => (
            <Reveal className="h-full" key={product.id}>
              <ProductCard
                category={t(`products.${product.id}.category`)}
                description={t(`products.${product.id}.description`)}
                href={product.href}
                image={product.image}
                imageAlt={t(`products.${product.id}.imageAlt`)}
                linkLabel={product.href ? t("viewProduct") : undefined}
                locale={locale}
                name={t(`products.${product.id}.name`)}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
