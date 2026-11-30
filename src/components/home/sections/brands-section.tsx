import { getTranslations } from "next-intl/server";
import { Section } from "@/components/layout/section";
import { ClientsSlider } from "@/components/home/clients-slider";

const CLIENT_LOGO_SOURCES = [
  "/images/clients/imgi_146_logo_en_26_faf1e83c0c.png",
  "/images/clients/imgi_68_logo_en_21_4c6cb3b9d3.png",
  "/images/clients/imgi_71_logo_en_19_b4a546c986.png",
  "/images/clients/imgi_74_logo_en_23_8a4362d457.png",
  "/images/clients/imgi_150_logo_en_20_13c1d3053b.png",
  "/images/clients/imgi_76_logo_en_12_4a3610dd8e.png",
  "/images/clients/imgi_79_logo_en_7_6fcc7446fa.png",
  "/images/clients/imgi_73_logo_en_14_6516450a79.png",
  "/images/clients/imgi_148_logo_en_24_fedfa36423.png",
  "/images/clients/imgi_72_logo_en_17_bb7cc6808c.png",
  "/images/clients/imgi_69_logo_en_1_4e2e3599ba.png",
  "/images/clients/imgi_77_logo_en_18_a1afa46fde.png",
  "/images/clients/imgi_87_logo_en_2_8c3dc8cd9e.png",
  "/images/clients/imgi_83_logo_en_3_86f1a4bdd0.png",
  "/images/clients/imgi_84_logo_en_4_c9b9df50f3.png",
  "/images/clients/imgi_82_logo_en_5_4b4db3a827.png",
  "/images/clients/imgi_88_logo_en_6_fe642661df.png",
  "/images/clients/imgi_85_logo_en_8_715885609e.png",
  "/images/clients/imgi_86_logo_en_9_f4ba736769.png",
  "/images/clients/imgi_80_logo_en_10_09b9ec58e7.png",
  "/images/clients/imgi_81_logo_en_11_1620e63f74.png",
  "/images/clients/imgi_78_logo_en_13_4dd3d62e53.png",
  "/images/clients/imgi_75_logo_en_15_4521cbc2a1.png",
  "/images/clients/imgi_80_logo_en_16_c4ce5213aa.png",
  "/images/clients/imgi_78_logo_en_22_c98a188e87.png",
  "/images/clients/imgi_70_logo_en_25_09b053cb21.png",
  "/images/clients/imgi_74_logo_en_27_1a5ada4238.png",
  "/images/clients/imgi_72_logo_en_28_fe7c4dd48e.png",
  "/images/clients/imgi_76_logo_en_29_0147e74bef.png",
  "/images/clients/imgi_73_logo_en_30_63a6f69894.png",
] as const;

export async function BrandsSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "Brands" });
  const names = t.raw("names") as string[];
  const clients = CLIENT_LOGO_SOURCES.map((src, index) => ({
    src,
    name: names[index] ?? `Client ${index + 1}`,
  }));

  return (
    <Section className="bg-muted" containerClassName="text-center">
      <h2 className="mx-auto max-w-4xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {t("title")}
      </h2>
      <ClientsSlider
        clients={clients}
        labels={{
          ariaLabel: t("ariaLabel"),
          previousSlide: t("previousSlide"),
          nextSlide: t("nextSlide"),
          playSlider: t("playSlider"),
          pauseSlider: t("pauseSlider"),
          slidePosition: t("slidePosition", { current: "{current}", total: "{total}" }),
          showSlide: t("showSlide", { current: "{current}", total: "{total}" }),
        }}
      />
    </Section>
  );
}
