import { Landmark } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LOCALE_LABELS, SUPPORTED_LOCALES, type Locale } from "@/i18n/dict";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";

export function LocaleSwitcher() {
  const { locale, t } = useI18n();
  const navigate = useNavigate();
  const location = useLocation();

  const switchTo = (next: Locale) => {
    if (next === locale) return;
    localStorage.setItem("bongeunsa.locale", next);
    const parts = location.pathname.split("/");
    parts[1] = next;
    navigate(parts.join("/") + location.search, { replace: false });
  };

  return (
    <nav
      aria-label={t("header.language", "Language selector")}
      className="flex items-center gap-1 rounded-full border border-border bg-card p-1 text-xs"
    >
      {SUPPORTED_LOCALES.map((itemLocale) => (
        <button
          key={itemLocale}
          type="button"
          aria-pressed={itemLocale === locale}
          aria-label={`${LOCALE_LABELS[itemLocale]}${itemLocale === locale ? `, ${t("common.current", "current")}` : ""}`}
          onClick={() => switchTo(itemLocale)}
          className={cn(
            "rounded-full px-3 py-1 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            itemLocale === locale
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {LOCALE_LABELS[itemLocale]}
        </button>
      ))}
    </nav>
  );
}

interface PageHeaderProps {
  title?: string;
}

export function PageHeader({ title }: PageHeaderProps) {
  const { locale, t } = useI18n();

  return (
    <header className="relative flex items-center justify-between gap-3 border-b border-border bg-background/80 px-4 py-3 backdrop-blur">
      <a href="#main-content" className="skip-link">
        {t("common.skip_to_content", "Skip to content")}
      </a>

      <Link
        to={`/${locale}`}
        className="flex items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <span
          aria-hidden
          className="grid h-8 w-8 place-items-center rounded-full bg-primary text-primary-foreground"
        >
          <Landmark className="h-4 w-4" />
        </span>
        <span className="font-serif text-base font-semibold leading-none">
          {title ?? t("app.title", "Bongeunsa")}
        </span>
      </Link>

      <LocaleSwitcher />
    </header>
  );
}
