import { Helmet } from "react-helmet-async";
import { Link, useSearchParams } from "react-router-dom";
import { AlertTriangle, Home, RefreshCcw } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";

const reasonFallbacks: Record<string, string> = {
  "invalid-token": "Invalid access token.",
  "result-missing": "Result data could not be found.",
  "survey-inactive": "The survey is currently unavailable.",
  network: "A network error occurred while loading data.",
  unknown: "Something went wrong. Please try again.",
};

export default function ErrorPage() {
  const { locale, t } = useI18n();
  const [searchParams] = useSearchParams();

  const reason = searchParams.get("reason") ?? "unknown";
  const retryTo = searchParams.get("retryTo") ?? `/${locale}/tour`;

  const description = t(
    `error.${reason}`,
    reasonFallbacks[reason] ?? reasonFallbacks.unknown,
  );

  return (
    <div className="app-canvas flex flex-col">
      <Helmet>
        <title>{t("common.error", "Error")} | {t("app.title")}</title>
      </Helmet>
      <PageHeader />

      <main id="main-content" className="flex flex-1 items-center justify-center px-4 py-8" tabIndex={-1}>
        <section className="w-full max-w-md rounded-md border border-border bg-card p-6 text-center" role="alert">
          <span
            aria-hidden
            className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full bg-destructive/15 text-destructive"
          >
            <AlertTriangle className="h-6 w-6" />
          </span>
          <h1 className="font-serif text-xl font-bold">{t("common.error", "Error")}</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>

          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            <Button asChild size="lg">
              <Link to={retryTo}>
                <RefreshCcw className="h-4 w-4" />
                {t("common.retry", "Try again")}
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
