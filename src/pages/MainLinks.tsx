import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ChevronRight, ExternalLink } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/i18n/I18nProvider";
import { PageHeader } from "@/components/PageHeader";
import { DEFAULT_LOCALE } from "@/i18n/dict";

interface ShortcutLink {
  id: string;
  url: string;
  open_mode: string;
  display_order: number;
  shortcut_link_translations: { locale: string; label: string }[];
}

export default function MainLinks() {
  const { locale, t } = useI18n();
  const [links, setLinks] = useState<ShortcutLink[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data, error } = await supabase
        .from("shortcut_links")
        .select("id, url, open_mode, display_order, shortcut_link_translations(locale, label)")
        .eq("is_active", true)
        .order("display_order", { ascending: true });
      if (!cancelled) {
        if (error) {
          setLoadError(true);
          setLinks([]);
        } else {
          setLoadError(false);
          setLinks((data as ShortcutLink[] | null) ?? []);
        }
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const labelOf = (l: ShortcutLink) =>
    l.shortcut_link_translations.find((x) => x.locale === locale)?.label ??
    l.shortcut_link_translations.find((x) => x.locale === DEFAULT_LOCALE)?.label ??
    l.url;

  return (
    <div className="app-canvas flex flex-col">
      <Helmet>
        <title>{t("app.title")}</title>
      </Helmet>
      <PageHeader />

      <main id="main-content" className="flex-1 px-4 py-8" tabIndex={-1}>
        <section className="mb-8 text-center animate-fade-in">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-md border border-border mb-6">
            <img src="/images/main_entrance.png" alt={t("app.title")} className="h-full w-full object-cover" />
          </div>
          <h1 className="font-serif text-2xl font-bold leading-tight">{t("app.title")}</h1>
          <p className="mt-3 text-sm text-muted-foreground">{t("main.intro")}</p>
        </section>

        <section className="space-y-3">
          {loading ? (
            <p className="text-center text-sm text-muted-foreground" role="status" aria-live="polite">
              {t("common.loading")}
            </p>
          ) : loadError ? (
            <p className="text-center text-sm text-destructive" role="alert">
              {t("common.error")}
            </p>
          ) : (
            links.map((l) => (
              <a
                key={l.id}
                href={l.url}
                target={l.open_mode === "new_tab" ? "_blank" : "_self"}
                rel="noopener noreferrer"
                className="btn-link-row"
                aria-label={`${labelOf(l)}${l.open_mode === "new_tab" ? " (opens in new tab)" : ""}`}
              >
                <span className="font-medium">{labelOf(l)}</span>
                <ExternalLink className="h-4 w-4 text-muted-foreground" aria-hidden />
              </a>
            ))
          )}

          <Link to={`/${locale}/tour`} className="btn-link-row !bg-primary !text-primary-foreground !border-primary">
            <span className="font-medium">{t("main.tour_cta")}</span>
            <ChevronRight className="h-4 w-4" aria-hidden />
          </Link>
        </section>
      </main>

      <footer className="border-t border-border px-4 py-4 text-center text-xs text-muted-foreground">
        {t("main.footer")}
      </footer>
    </div>
  );
}
