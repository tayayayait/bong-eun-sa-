import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Clock, MapPin, Sparkles } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";

export default function TourStart() {
  const { locale, t } = useI18n();

  return (
    <div className="app-canvas flex flex-col">
      <Helmet>
        <title>{t("tour.start.title")} | {t("app.title")}</title>
      </Helmet>
      <PageHeader />

      <main id="main-content" className="flex-1 px-4 py-8" tabIndex={-1}>
        <div className="mx-auto max-w-md text-center animate-fade-in">
          <span
            aria-hidden
            className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-accent/20 text-accent"
          >
            <Sparkles className="h-7 w-7" />
          </span>
          <h1 className="mt-4 font-serif text-2xl font-bold">{t("tour.start.title")}</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t("tour.start.desc")}</p>

          <ul className="mt-8 space-y-3 text-left text-sm">
            <li className="flex items-center gap-3 rounded-md border border-border bg-card px-4 py-3">
              <MapPin className="h-4 w-4 text-primary" aria-hidden />
              <span>{t("tour.start.halls", "30 halls")}</span>
            </li>
            <li className="flex items-center gap-3 rounded-md border border-border bg-card px-4 py-3">
              <Clock className="h-4 w-4 text-primary" aria-hidden />
              <span>{t("tour.start.duration")}</span>
            </li>
          </ul>

          <Button asChild size="lg" className="mt-8 w-full">
            <Link to={`/${locale}/tour/profile`}>{t("tour.start.cta")}</Link>
          </Button>
        </div>
      </main>
    </div>
  );
}
