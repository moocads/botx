import { getTranslations } from "next-intl/server";
import { Section } from "@/components/layout/section";
import type { Locale } from "@/i18n/routing";

type LegalNamespace = "PrivacyPolicy" | "TermsOfUse";

const SECTION_KEYS = {
  PrivacyPolicy: ["collection", "use", "sharing", "cookies", "retention", "rights"],
  TermsOfUse: ["websiteUse", "information", "intellectualProperty", "thirdParty", "liability", "changes"],
} as const;

export async function LegalDocumentSection({
  locale,
  namespace,
}: {
  locale: Locale;
  namespace: LegalNamespace;
}) {
  const t = await getTranslations({ locale, namespace });
  const sectionKeys = SECTION_KEYS[namespace];

  return (
    <>
      <Section className="bg-muted">
        <p className="text-sm font-semibold tracking-widest text-primary uppercase">{t("label")}</p>
        <h1 className="mt-3 max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          {t("title")}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">{t("intro")}</p>
        <p className="mt-6 text-sm text-muted-foreground">{t("lastUpdated")}</p>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl">
          {sectionKeys.map((key) => (
            <article key={key} className="border-b py-8 first:pt-0 last:border-b-0 last:pb-0">
              <h2 className="text-2xl font-semibold tracking-tight">{t(`sections.${key}.title`)}</h2>
              <p className="mt-4 leading-8 text-muted-foreground">{t(`sections.${key}.body`)}</p>
            </article>
          ))}
          <div className="mt-12 rounded-xl bg-muted p-6">
            <h2 className="text-xl font-semibold">{t("contact.title")}</h2>
            <p className="mt-3 leading-7 text-muted-foreground">{t("contact.description")}</p>
            <a
              href="mailto:info@botx.com"
              className="mt-4 inline-flex font-medium text-primary underline-offset-4 hover:underline"
            >
              info@botx.com
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
