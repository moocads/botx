"use client";

import { Suspense, useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Check, ChevronDown, Languages } from "lucide-react";
import { getPathname, usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const LOCALE_LABELS: Record<Locale, { short: string; full: string }> = {
  en: { short: "EN", full: "English" },
  zh: { short: "中文", full: "中文" },
  fr: { short: "FR", full: "Français" },
};

interface LanguageSwitcherProps {
  className?: string;
  onNavigate?: () => void;
}

export function LanguageSwitcher(props: LanguageSwitcherProps) {
  return (
    <Suspense fallback={<div className={cn("h-8 w-24", props.className)} aria-hidden="true" />}>
      <LanguageSwitcherInner {...props} />
    </Suspense>
  );
}

function LanguageSwitcherInner({ className, onNavigate }: LanguageSwitcherProps) {
  const t = useTranslations("Common");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const currentLocale = hasSupportedLocale(locale) ? locale : routing.defaultLocale;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        disabled={isPending}
        aria-label={t("language")}
        className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "min-w-20", className)}
      >
        <Languages className="size-4 text-muted-foreground" aria-hidden="true" />
        <span>{LOCALE_LABELS[currentLocale].short}</span>
        <ChevronDown className="size-4 text-muted-foreground" aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-36">
        {routing.locales.map((target) => (
          <DropdownMenuItem
            key={target}
            disabled={isPending}
            render={<a href={getPathname({ href: pathname, locale: target })} hrefLang={target} />}
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              onNavigate?.();
              startTransition(() => router.replace(pathname, { locale: target }));
            }}
            className="justify-between px-3 py-2"
          >
            {LOCALE_LABELS[target].full}
            {currentLocale === target ? <Check className="size-4" aria-hidden="true" /> : null}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function hasSupportedLocale(locale: string): locale is Locale {
  return routing.locales.some((supportedLocale) => supportedLocale === locale);
}
