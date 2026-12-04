import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { siteConfig } from "@/lib/site-config";
import { Container } from "./container";
import { SubscribeForm } from "./subscribe-form";

const EXPLORE_LINKS = [
  { key: "products", href: "/#products" },
  { key: "industries", href: "/#industries" },
  { key: "about", href: "/about" },
] as const;

const SOLUTION_LINKS = [
  { key: "cleaning", href: "/#products" },
  { key: "materialHandling", href: "/#products" },
  { key: "groundsCare", href: "/#products" },
] as const;

export async function SiteFooter({ locale }: { locale: Locale }) {
  const tNav = await getTranslations({ locale, namespace: "Nav" });
  const t = await getTranslations({ locale, namespace: "Footer" });
  const common = await getTranslations({ locale, namespace: "Common" });
  const linkLocale = locale === routing.defaultLocale ? undefined : locale;

  return (
    <footer className="border-t bg-neutral-950 py-16 text-white">
      <Container className="flex flex-col gap-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" locale={linkLocale} className="inline-flex">
              <Image
                src="/botx-logo.svg"
                alt={siteConfig.name}
                width={150}
                height={60}
                className="h-12 w-auto brightness-0 invert"
              />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-6 text-white/65">{t("description")}</p>
            <address className="mt-6 flex flex-col gap-3 text-sm not-italic text-white/70">
              <span className="flex items-start gap-3">
                <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand-300" />
                {t("location")}
              </span>
              {/* <a
                href={siteConfig.contact.phoneHref}
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <Phone aria-hidden="true" className="size-4 text-brand-300" />
                {siteConfig.contact.phoneDisplay}
              </a> */}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <Mail aria-hidden="true" className="size-4 text-brand-300" />
                {siteConfig.contact.email}
              </a>
            </address>
          </div>

          <nav aria-label={t("explore")}>
            <h2 className="text-sm font-semibold tracking-widest uppercase">{t("explore")}</h2>
            <ul className="mt-6 flex flex-col gap-3 text-sm text-white/65">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    locale={linkLocale}
                    className="transition-colors hover:text-white"
                  >
                    {tNav(item.key)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={siteConfig.bookDemoPath}
                  locale={linkLocale}
                  className="transition-colors hover:text-white"
                >
                  {common("bookDemo")}
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label={t("solutions")}>
            <h2 className="text-sm font-semibold tracking-widest uppercase">{t("solutions")}</h2>
            <ul className="mt-6 flex flex-col gap-3 text-sm text-white/65">
              {SOLUTION_LINKS.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    locale={linkLocale}
                    className="transition-colors hover:text-white"
                  >
                    {t(`solutionLinks.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="mt-8 text-sm font-semibold tracking-widest uppercase">{t("socialMedia")}</h2>
            <ul className="mt-4 flex flex-wrap gap-4 text-sm text-white/65">
              {siteConfig.social.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="inline-flex items-center gap-1 transition-colors hover:text-white">
                    {item.label}
                    <ExternalLink aria-hidden="true" className="size-3" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold tracking-widest uppercase">{t("subscribe.title")}</h2>
            <p className="mt-6 text-sm leading-6 text-white/65">{t("subscribe.description")}</p>
            <div className="mt-6">
              <SubscribeForm
                emailLabel={t("subscribe.emailLabel")}
                emailPlaceholder={t("subscribe.placeholder")}
                submitLabel={t("subscribe.button")}
                pendingMessage={t("subscribe.pending")}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-white/50 md:flex-row md:items-center md:justify-between">
          <p>
            © <CopyrightYear /> {siteConfig.name}. {t("rights")}
          </p>
          <nav aria-label={common("footerNavigation")}>
            <ul className="flex flex-wrap gap-6">
              <li>
                <Link
                  href="/privacy-policy"
                  locale={linkLocale}
                  className="transition-colors hover:text-white"
                >
                  {t("privacyPolicy")}
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-use"
                  locale={linkLocale}
                  className="transition-colors hover:text-white"
                >
                  {t("termsOfUse")}
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  );
}

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
