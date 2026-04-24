import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ChevronLeft } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/i18n/I18nProvider";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { DEFAULT_LOCALE } from "@/i18n/dict";
import { toast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  computeScoreBuckets,
  pickBestResultTypeId,
  type AnswerMap,
  type ScoringResultType,
} from "@/lib/scoring";
import {
  clearTourProgress,
  loadTourProgress,
  saveTourProgress,
  type TourProgressSnapshot,
} from "@/lib/tourSession";
import { localizeSeedChoiceText, localizeSeedQuestionTranslation } from "@/lib/seedContentI18n";

interface QuestionRow {
  id: string;
  question_order: number;
  hall_image_url: string | null;
  map_image_url: string | null;
  question_translations: {
    locale: string;
    hall_name: string;
    hall_description: string | null;
    hall_image_alt: string | null;
    question_text: string;
    cta_text: string | null;
  }[];
  question_choices: {
    id: string;
    choice_order: number;
    choice_translations: { locale: string; choice_text: string }[];
    choice_scores: { result_type_id: string; score: number }[];
  }[];
}

export default function TourQuestions() {
  const { locale, t } = useI18n();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState<QuestionRow[]>([]);
  const [resultTypes, setResultTypes] = useState<ScoringResultType[]>([]);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState<string | null>(null);
  const [submissionId, setSubmissionId] = useState<string | null>(null);
  const [step, setStep] = useState(0); // 0..(2*N-1): even=hall intro, odd=question
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [restoreOpen, setRestoreOpen] = useState(false);
  const [restoreSnapshot, setRestoreSnapshot] = useState<TourProgressSnapshot | null>(null);
  const [restoreLoading, setRestoreLoading] = useState(false);

  const goToError = useCallback((reason: string, retryTo: string) => {
    navigate(
      `/${locale}/error?reason=${encodeURIComponent(reason)}&retryTo=${encodeURIComponent(retryTo)}`,
      { replace: true },
    );
  }, [locale, navigate]);

  useEffect(() => {
    let cancelled = false;
    const storedToken = localStorage.getItem("bongeunsa.token");
    if (!storedToken) {
      navigate(`/${locale}/tour/profile`, { replace: true });
      return;
    }
    setToken(storedToken);

    (async () => {
      const [subRes, rtRes] = await Promise.all([
        supabase
          .from("submissions")
          .select("id, status, result_type_id, locale, survey_version_id")
          .eq("token", storedToken)
          .maybeSingle(),
        supabase.from("result_types").select("id, code, priority").eq("is_active", true).order("priority"),
      ]);
      if (cancelled) return;
      if (subRes.error || rtRes.error) {
        goToError("network", `/${locale}/tour/questions`);
        return;
      }

      const subData = subRes.data;
      if (!subData) {
        navigate(`/${locale}/tour/profile`, { replace: true });
        return;
      }
      if (subData.status === "completed" && subData.result_type_id) {
        clearTourProgress(storedToken);
        navigate(`/${subData.locale}/tour/result/${storedToken}`, { replace: true });
        return;
      }
      if (!rtRes.data?.length) {
        goToError("survey-inactive", `/${locale}/tour`);
        return;
      }

      let surveyVersionId = subData.survey_version_id;
      if (!surveyVersionId) {
        const activeVersionRes = await supabase
          .from("survey_versions")
          .select("id")
          .eq("is_active", true)
          .order("created_at", { ascending: false })
          .limit(1)
          .maybeSingle();
        if (cancelled) return;
        if (activeVersionRes.error) {
          goToError("network", `/${locale}/tour/questions`);
          return;
        }
        surveyVersionId = activeVersionRes.data?.id ?? null;
        if (!surveyVersionId) {
          goToError("survey-inactive", `/${locale}/tour`);
          return;
        }

        const patchSubmissionRes = await supabase
          .from("submissions")
          .update({ survey_version_id: surveyVersionId })
          .eq("id", subData.id);
        if (cancelled) return;
        if (patchSubmissionRes.error) {
          goToError("network", `/${locale}/tour/questions`);
          return;
        }
      }

      const qRes = await supabase
        .from("survey_questions")
        .select(
          "id, question_order, hall_image_url, map_image_url, " +
            "question_translations(locale, hall_name, hall_description, hall_image_alt, question_text, cta_text), " +
            "question_choices(id, choice_order, choice_translations(locale, choice_text), choice_scores(result_type_id, score))",
        )
        .eq("survey_version_id", surveyVersionId)
        .eq("is_published", true)
        .order("question_order", { ascending: true });
      if (cancelled) return;
      if (qRes.error) {
        goToError("network", `/${locale}/tour/questions`);
        return;
      }

      setSubmissionId(subData.id);

      const qs = (qRes.data as unknown as QuestionRow[] | null) ?? [];
      if (!qs.length) {
        goToError("survey-inactive", `/${locale}/tour`);
        return;
      }
      qs.forEach((q) => q.question_choices.sort((a, b) => a.choice_order - b.choice_order));
      setQuestions(qs);
      setResultTypes((rtRes.data as ScoringResultType[] | null) ?? []);

      // Resume previous answers from server state
      const prevRes = await supabase
        .from("submission_answers")
        .select("question_id, choice_id")
        .eq("submission_id", subData.id);
      if (cancelled) return;
      if (prevRes.error) {
        goToError("network", `/${locale}/tour/questions`);
        return;
      }

      const serverAnswers: AnswerMap = {};
      prevRes.data?.forEach((answerRow) => {
        serverAnswers[answerRow.question_id] = answerRow.choice_id;
      });
      setAnswers(serverAnswers);

      const firstUnanswered = qs.findIndex((q) => !serverAnswers[q.id]);
      const initialStep = firstUnanswered >= 0 ? firstUnanswered * 2 : Math.max(qs.length * 2 - 1, 0);
      setStep(initialStep);

      const snapshot = loadTourProgress(storedToken);
      if (snapshot && snapshot.submissionId === subData.id && snapshot.locale === subData.locale) {
        const serverCount = Object.keys(serverAnswers).length;
        const snapshotCount = Object.keys(snapshot.answers).length;
        if (snapshot.step > initialStep || snapshotCount > serverCount) {
          setRestoreSnapshot(snapshot);
          setRestoreOpen(true);
        }
      }

      setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, [goToError, locale, navigate]);

  useEffect(() => {
    if (loading || !token || !submissionId || !questions.length) return;
    saveTourProgress(token, {
      submissionId,
      locale,
      step,
      answers,
    });
  }, [answers, loading, locale, questions.length, step, submissionId, token]);

  const totalQuestions = questions.length;
  const qIdx = Math.floor(step / 2);
  const isQuestionView = step % 2 === 1;
  const currentQ = questions[qIdx];
  const maxStep = Math.max(totalQuestions * 2 - 1, 0);

  const tx = useMemo(() => {
    if (!currentQ) return null;
    const fallbackTx =
      currentQ.question_translations.find((x) => x.locale === locale) ??
      currentQ.question_translations.find((x) => x.locale === DEFAULT_LOCALE)
    if (!fallbackTx) return null;
    return localizeSeedQuestionTranslation(locale, currentQ.id, fallbackTx);
  }, [currentQ, locale]);

  const choiceText = (cId: string) => {
    const c = currentQ?.question_choices.find((x) => x.id === cId);
    const text =
      c?.choice_translations.find((x) => x.locale === locale)?.choice_text ??
      c?.choice_translations.find((x) => x.locale === DEFAULT_LOCALE)?.choice_text ??
      "";
    return localizeSeedChoiceText(locale, cId, text);
  };

  const handleSelect = async (choiceId: string) => {
    if (!currentQ || !submissionId) return;
    const newAnswers = { ...answers, [currentQ.id]: choiceId };
    setAnswers(newAnswers);

    // Server upsert
    const upsertRes = await supabase
      .from("submission_answers")
      .upsert(
        { submission_id: submissionId, question_id: currentQ.id, choice_id: choiceId },
        { onConflict: "submission_id,question_id" },
      );
    if (upsertRes.error) {
      toast({ title: t("common.error"), variant: "destructive" });
      setAnswers(answers);
      return;
    }

    setTimeout(() => {
      if (qIdx + 1 >= totalQuestions) {
        finalize(newAnswers);
      } else {
        setStep((prev) => prev + 1);
      }
    }, 250);
  };

  const finalize = async (finalAnswers: AnswerMap) => {
    if (!submissionId || !token) return;
    const { scores, recentScores } = computeScoreBuckets(questions, resultTypes, finalAnswers);
    const bestResultTypeId = pickBestResultTypeId(resultTypes, scores, recentScores);
    if (!bestResultTypeId) {
      goToError("result-missing", `/${locale}/tour/questions`);
      return;
    }

    const startedAtIso = new Date().toISOString();
    const { data: subRow } = await supabase
      .from("submissions")
      .select("started_at")
      .eq("id", submissionId)
      .maybeSingle();
    const duration = subRow?.started_at
      ? Math.floor((Date.now() - new Date(subRow.started_at).getTime()) / 1000)
      : null;

    const updateRes = await supabase
      .from("submissions")
      .update({
        status: "completed",
        result_type_id: bestResultTypeId,
        score_snapshot: scores,
        completed_at: startedAtIso,
        duration_seconds: duration,
      })
      .eq("id", submissionId);
    if (updateRes.error) {
      goToError("network", `/${locale}/tour/questions`);
      return;
    }

    clearTourProgress(token);
    navigate(`/${locale}/tour/result/${token}`);
  };

  const restoreProgress = () => {
    if (!restoreSnapshot) return;
    setAnswers(restoreSnapshot.answers);
    setStep(Math.min(Math.max(restoreSnapshot.step, 0), maxStep));
    setRestoreSnapshot(null);
    setRestoreOpen(false);
  };

  const restartProgress = async () => {
    if (!submissionId || !token) return;
    setRestoreLoading(true);
    const { error } = await supabase.from("submission_answers").delete().eq("submission_id", submissionId);
    setRestoreLoading(false);
    if (error) {
      toast({ title: t("common.error"), variant: "destructive" });
      return;
    }
    setAnswers({});
    setStep(0);
    clearTourProgress(token);
    setRestoreSnapshot(null);
    setRestoreOpen(false);
  };

  if (loading || !currentQ || !tx) {
    return (
      <div className="app-canvas flex min-h-screen items-center justify-center">
        <p className="text-sm text-muted-foreground" role="status" aria-live="polite">
          {t("common.loading")}
        </p>
      </div>
    );
  }

  const progressValue = ((qIdx + (isQuestionView ? 0.5 : 0)) / totalQuestions) * 100;

  return (
    <div className="app-canvas flex flex-col">
      <Helmet><title>{tx.hall_name} | {t("app.title")}</title></Helmet>
      <header className="flex items-center justify-between border-b border-border bg-background/80 px-4 py-3">
        <button
          type="button"
          aria-label={t("common.back")}
          onClick={() => (step > 0 ? setStep((prev) => prev - 1) : navigate(`/${locale}/tour/profile`))}
          className="grid h-9 w-9 place-items-center rounded-full hover:bg-secondary"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex-1 px-3">
          <Progress
            value={progressValue}
            aria-label={`${qIdx + 1} / ${totalQuestions}`}
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progressValue)}
            aria-valuetext={`${Math.round(progressValue)}%`}
            className="h-2"
          />
        </div>
        <span className="text-xs tabular-nums text-muted-foreground">{qIdx + 1}/{totalQuestions}</span>
      </header>

      <main id="main-content" key={step} className="flex-1 px-4 py-6 animate-fade-in" tabIndex={-1}>
        {!isQuestionView ? (
          <div>
            <div className="aspect-[4/3] w-full overflow-hidden rounded-md border border-border bg-secondary">
              {currentQ.hall_image_url || currentQ.question_order === 1 ? (
                <img src={currentQ.hall_image_url || "/images/bongeunsa_grounds.png"} alt={tx.hall_image_alt ?? tx.hall_name} className="h-full w-full object-cover" />
              ) : (
                <div className="grid h-full w-full place-items-center font-serif text-3xl text-muted-foreground">
                  {tx.hall_name}
                </div>
              )}
            </div>
            <h2 className="mt-5 font-serif text-xl font-bold">{tx.hall_name}</h2>
            {tx.hall_description && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tx.hall_description}</p>}
            <Button size="lg" className="mt-6 w-full" onClick={() => setStep((prev) => prev + 1)}>
              {tx.cta_text ?? t("tour.q.cta_default")}
            </Button>
          </div>
        ) : (
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">{tx.hall_name}</p>
            <h2 className="mt-2 font-serif text-lg font-semibold leading-snug">{tx.question_text}</h2>
            <ul className="mt-5 space-y-2.5" role="radiogroup" aria-label={tx.question_text}>
              {currentQ.question_choices.map((c) => {
                const selected = answers[currentQ.id] === c.id;
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => handleSelect(c.id)}
                      className={`block w-full rounded-md border px-4 py-3.5 text-left text-sm transition-colors ${
                        selected
                          ? "border-primary bg-primary/10 text-foreground"
                          : "border-border bg-card hover:bg-secondary"
                      }`}
                    >
                      {choiceText(c.id)}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </main>

      <AlertDialog open={restoreOpen} onOpenChange={setRestoreOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("tour.resume.title")}</AlertDialogTitle>
            <AlertDialogDescription>{t("tour.resume.desc")}</AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={restartProgress}
              disabled={restoreLoading}
            >
              {t("tour.resume.restart")}
            </Button>
            <Button
              type="button"
              onClick={restoreProgress}
              disabled={restoreLoading}
            >
              {t("tour.resume.continue")}
            </Button>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
