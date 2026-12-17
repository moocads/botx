"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/site-config";
import { buttonVariants } from "@/components/ui/button";
import { LanguageSwitcher } from "./language-switcher";

export function MobileNav() {
  const menu = useRef<HTMLDetailsElement>(null);
  const tNav = useTranslations("Nav");
  const t = useTranslations("Common");

  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }

  return (
    <details ref={menu} className="group/mobile-nav md:hidden">
      <summary
        aria-controls="mobile-menu"
        className={buttonVariants({
          variant: "ghost",
          size: "icon",
          className: "list-none [&::-webkit-details-marker]:hidden",
        })}
      >
        <Menu className="size-5 group-open/mobile-nav:hidden" aria-hidden="true" />
        <X className="hidden size-5 group-open/mobile-nav:block" aria-hidden="true" />
        <span className="sr-only group-open/mobile-nav:hidden">{t("openMenu")}</span>
        <span className="sr-only hidden group-open/mobile-nav:inline">{t("closeMenu")}</span>
      </summary>
      <nav
        id="mobile-menu"
        aria-label={t("mobileNavigation")}
        className="absolute inset-x-0 top-full flex flex-col gap-2 border-b bg-background p-6 shadow-soft"
      >
        {siteConfig.nav.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            onClick={closeMenu}
            className="rounded-md px-3 py-2 text-base transition-colors hover:bg-muted"
          >
            {tNav(item.key)}
          </Link>
        ))}
        <Link
          href={siteConfig.bookDemoPath}
          onClick={closeMenu}
          className={buttonVariants({ className: "mt-2", size: "lg" })}
        >
          {t("bookDemo")}
        </Link>
        <div className="border-t pt-4">
          <LanguageSwitcher className="w-full justify-between" onNavigate={closeMenu} />
        </div>
      </nav>
    </details>
  );
}
