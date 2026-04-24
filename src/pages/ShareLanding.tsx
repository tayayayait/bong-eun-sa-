import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, Home, Sparkles } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/i18n/I18nProvider";
import { DEFAULT_LOCALE } from "@/i18n/dict";
import { PageHeader } from "@/components/PageHeader";
import { ShareButtons } from "@/components/ShareButtons";
import { Button } from "@/components/ui/button";
import { localizeSeedResultTranslation } from "@/lib/seedContentI18n";

interface SharedResultPayload {
  code: string;
  name: string;
  short_summary: string | null;
  share_text: string | null;
  result_image_url: string | null;
}

export default function ShareLanding() {
  const { locale, t } = useI18n();
  const { token } = useParams<{ token: string }>();
  const [loading, setLoading] = useState(true);
  const [errorReason, setErrorReason] = useState<string | null>(null);
  const [result, setResult] = useState<SharedResultPayload | null>(null);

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
        .select("code, result_image_url, result_type_translations(locale, name, short_summary, share_text)")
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

      const translations =
        resultType.result_type_translations as {
          locale: string;
          name: string;
          short_summary: string | null;
          share_text: string | null;
        }[];

      const tx =
        translations.find((item) => item.locale === locale) ??
        translations.find((item) => item.locale === DEFAULT_LOCALE);
      if (!tx) {
        setErrorReason("result-missing");
        setLoading(false);
        return;
      }

      const localizedTx = localizeSeedResultTranslation(locale, resultType.code as string, tx);

      setResult({
        code: resultType.code as string,
        name: localizedTx.name,
        short_summary: localizedTx.short_summary,
        share_text: localizedTx.share_text,
        result_image_url: resultType.result_image_url as string | null,
      });
      setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, [locale, token]);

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

  const resultUrl = `/${locale}/tour/result/${token}`;
  const shareText = result.share_text ?? result.name;

  return (
    <div className="app-canvas flex flex-col">
      <Helmet>
        <title>{result.name} | {t("app.title")}</title>
        <meta property="og:title" content={result.name} />
        <meta property="og:description" content={result.short_summary ?? ""} />
      </Helmet>
      <PageHeader />

      <main id="main-content" className="flex-1 px-4 py-6 animate-fade-in" tabIndex={-1}>
        <section className="mx-auto max-w-md rounded-md border border-border bg-card p-5">
          <div className="aspect-square w-full overflow-hidden rounded-md border border-border bg-gradient-to-br from-accent/30 via-secondary to-primary/20">
            {result.result_image_url ? (
              <img src={result.result_image_url} alt={result.name} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                <Sparkles className="h-10 w-10 text-primary" />
                <p className="font-serif text-2xl font-bold">{result.name}</p>
              </div>
            )}
          </div>

          <h1 className="mt-5 text-center font-serif text-2xl font-bold">{result.name}</h1>
          {result.short_summary && (
            <p className="mt-2 text-center text-sm text-muted-foreground">{result.short_summary}</p>
          )}

          <ShareButtons
            locale={locale}
            token={token!}
            title={result.name}
            text={shareText}
            className="mt-5"
          />

          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <Button asChild size="lg">
              <Link to={resultUrl}>
                <ArrowRight className="h-4 w-4" />
                {t("tour.result.share", "View result")}
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to={`/${locale}`}>
                <Home className="h-4 w-4" />
                {t("tour.result.home", "Home")}
              </Link>
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}
