import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { siteConfig } from "@/lib/site-config";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Container } from "./container";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";
import { MobileNav } from "./mobile-nav";

export async function SiteHeader({ locale }: { locale: Locale }) {
  const tNav = await getTranslations({ locale, namespace: "Nav" });
  const t = await getTranslations({ locale, namespace: "Common" });
  const linkLocale = locale === routing.defaultLocale ? undefined : locale;

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-xl">
      <Container className="relative flex h-20 items-center gap-6">
        <Link
          href="/"
          locale={linkLocale}
          className="mr-auto flex shrink-0 items-center"
        >
          <Image
            src="/botx-logo.svg"
            alt={siteConfig.name}
            width={150}
            height={60}
            preload
            className="h-10 w-auto sm:h-16 dark:brightness-0 dark:invert"
          />
        </Link>
        <nav aria-label={t("primaryNavigation")} className="hidden items-center gap-8 md:flex">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              locale={linkLocale}
              className="text-sm text-muted-foreground transition-all duration-300 ease-out hover:text-foreground"
            >
              {tNav(item.key)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitcher className="hidden md:flex" />
          <ThemeToggle />
          <Link
            href={siteConfig.bookDemoPath}
            locale={linkLocale}
            className={cn(buttonVariants(), "hidden lg:inline-flex")}
          >
            {t("bookDemo")}
          </Link>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
