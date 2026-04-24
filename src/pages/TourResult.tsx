import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Home, RotateCcw, Sparkles } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/i18n/I18nProvider";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { DEFAULT_LOCALE } from "@/i18n/dict";
import { ShareButtons } from "@/components/ShareButtons";
import { clearTourProgress } from "@/lib/tourSession";
import { localizeSeedResultTranslation } from "@/lib/seedContentI18n";

interface ResultPayload {
  id: string;
  code: string;
  result_image_url: string | null;
  result_type_translations: {
    locale: string;
    name: string;
    short_summary: string | null;
    detailed_description: string | null;
    share_text: string | null;
    recommended_halls: string | null;
  }[];
}

export default function TourResult() {
  const { locale, t } = useI18n();
  const { token } = useParams<{ token: string }>();
  const navigate = useNavigate();
  const [result, setResult] = useState<ResultPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorReason, setErrorReason] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    if (!token) {
      setErrorReason("invalid-token");
      setLoading(false);
      return;
    }

    (async () => {
      const { data: submission, error: submissionError } = await supabase
        .from("submissions")
        .select("result_type_id")
        .eq("token", token)
        .maybeSingle();
      if (cancelled) return;
      if (submissionError) {
        setErrorReason("network");
        setLoading(false);
        return;
      }
      if (!submission?.result_type_id) {
        setErrorReason("result-missing");
        setLoading(false);
        return;
      }

      const { data: resultType, error: resultError } = await supabase
        .from("result_types")
        .select(
          "id, code, result_image_url, result_type_translations(locale, name, short_summary, detailed_description, share_text, recommended_halls)",
        )
        .eq("id", submission.result_type_id)
        .maybeSingle();
      if (cancelled) return;
      if (resultError) {
        setErrorReason("network");
        setLoading(false);
        return;
      }
      if (!resultType) {
        setErrorReason("result-missing");
        setLoading(false);
        return;
      }

      setResult(resultType as ResultPayload);
      setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, [token]);

  if (loading) {
    return (
      <div className="app-canvas flex min-h-screen items-center justify-center">
        <p className="text-sm text-muted-foreground" role="status" aria-live="polite">
          {t("common.loading")}
        </p>
      </div>
    );
  }

  if (errorReason || !result) {
    return (
      <Navigate
        to={`/${locale}/error?reason=${encodeURIComponent(errorReason ?? "result-missing")}&retryTo=${encodeURIComponent(`/${locale}/tour`)}`}
        replace
      />
    );
  }

  const rawTx =
    result.result_type_translations.find((x) => x.locale === locale) ??
    result.result_type_translations.find((x) => x.locale === DEFAULT_LOCALE)!;
  const tx = localizeSeedResultTranslation(locale, result.code, rawTx);
  const shareText = tx.share_text ?? tx.name;

  const handleRetry = () => {
    if (token) clearTourProgress(token);
    localStorage.removeItem("bongeunsa.token");
    navigate(`/${locale}/tour`);
  };

  return (
    <div className="app-canvas flex flex-col">
      <Helmet>
        <title>{tx.name} | {t("app.title")}</title>
        <meta property="og:title" content={tx.name} />
        <meta property="og:description" content={tx.short_summary ?? ""} />
      </Helmet>
      <PageHeader />

      <main id="main-content" className="flex-1 px-4 py-6 animate-fade-in" tabIndex={-1}>
        <div className="aspect-square w-full overflow-hidden rounded-md border border-border bg-gradient-to-br from-accent/30 via-secondary to-primary/20">
          {result.result_image_url || result.code === "mindful" ? (
            <img src={result.result_image_url || "/images/mindful_path.png"} alt={tx.name} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
              <Sparkles className="h-10 w-10 text-primary" />
              <p className="font-serif text-2xl font-bold">{tx.name}</p>
            </div>
          )}
        </div>

        <h1 className="mt-6 text-center font-serif text-2xl font-bold">{tx.name}</h1>
        {tx.short_summary && (
          <p className="mt-2 text-center text-sm text-accent-foreground/80">{tx.short_summary}</p>
        )}
        {tx.detailed_description && (
          <p className="mt-4 text-sm leading-relaxed text-foreground/90">{tx.detailed_description}</p>
        )}

        {tx.recommended_halls && (
          <section className="mt-6 rounded-md border border-border bg-card p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {t("tour.result.recommended")}
            </p>
            <p className="mt-2 text-sm">{tx.recommended_halls}</p>
          </section>
        )}

        <ShareButtons locale={locale} token={token!} title={tx.name} text={shareText} className="mt-6" />

        <div className="mt-3 grid grid-cols-2 gap-2">
          <Button onClick={handleRetry} variant="ghost">
            <RotateCcw className="mr-2 h-4 w-4" /> {t("tour.result.retry")}
          </Button>
          <Button asChild variant="ghost">
            <Link to={`/${locale}`}>
              <Home className="mr-2 h-4 w-4" /> {t("tour.result.home")}
            </Link>
          </Button>
        </div>
      </main>
    </div>
  );
}
