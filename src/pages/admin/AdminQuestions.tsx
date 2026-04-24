import { useEffect, useMemo, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { SUPPORTED_LOCALES, type Locale } from "@/i18n/dict";
import { toast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type QuestionTranslationRow = Tables<"question_translations">;
type QuestionChoiceRow = Tables<"question_choices">;
type ChoiceTranslationRow = Tables<"choice_translations">;
type ChoiceScoreRow = Tables<"choice_scores">;
type ResultTypeRow = Tables<"result_types">;

interface ResultTypeOption extends Pick<ResultTypeRow, "id" | "code" | "priority"> {
  displayName: string;
}

interface QuestionListItem extends Pick<Tables<"survey_questions">, "id" | "question_order" | "is_published" | "hall_image_url" | "map_image_url"> {
  question_translations: Pick<
    QuestionTranslationRow,
    "id" | "locale" | "hall_name" | "hall_description" | "hall_image_alt" | "question_text" | "cta_text"
  >[];
  question_choices: (Pick<QuestionChoiceRow, "id" | "choice_order"> & {
    choice_translations: Pick<ChoiceTranslationRow, "locale" | "choice_text">[];
    choice_scores: Pick<ChoiceScoreRow, "result_type_id" | "score">[];
  })[];
}

interface QuestionTranslationForm {
  hall_name: string;
  hall_description: string;
  hall_image_alt: string;
  question_text: string;
  cta_text: string;
}

interface ChoiceForm {
  id?: string;
  choice_order: number;
  texts: Record<Locale, string>;
  scores: Record<string, number>;
}

interface QuestionFormState {
  id?: string;
  question_order: number;
  is_published: boolean;
  hall_image_url: string;
  map_image_url: string;
  translations: Record<Locale, QuestionTranslationForm>;
  choices: ChoiceForm[];
}

function emptyTranslations(): Record<Locale, QuestionTranslationForm> {
  return SUPPORTED_LOCALES.reduce(
    (acc, locale) => {
      acc[locale] = {
        hall_name: "",
        hall_description: "",
        hall_image_alt: "",
        question_text: "",
        cta_text: "",
      };
      return acc;
    },
    {} as Record<Locale, QuestionTranslationForm>,
  );
}

function emptyChoiceTexts(): Record<Locale, string> {
  return SUPPORTED_LOCALES.reduce(
    (acc, locale) => {
      acc[locale] = "";
      return acc;
    },
    {} as Record<Locale, string>,
  );
}

function emptyChoiceScores(resultTypeIds: string[]): Record<string, number> {
  return resultTypeIds.reduce(
    (acc, resultTypeId) => {
      acc[resultTypeId] = 0;
      return acc;
    },
    {} as Record<string, number>,
  );
}

function emptyChoice(resultTypeIds: string[], choiceOrder: number): ChoiceForm {
  return {
    choice_order: choiceOrder,
    texts: emptyChoiceTexts(),
    scores: emptyChoiceScores(resultTypeIds),
  };
}

function newQuestionForm(resultTypeIds: string[], nextOrder: number): QuestionFormState {
  return {
    question_order: nextOrder,
    is_published: false,
    hall_image_url: "",
    map_image_url: "",
    translations: emptyTranslations(),
    choices: [
      emptyChoice(resultTypeIds, 1),
      emptyChoice(resultTypeIds, 2),
      emptyChoice(resultTypeIds, 3),
      emptyChoice(resultTypeIds, 4),
    ],
  };
}

function toOptionalText(value: string): string | null {
  const trimmed = value.trim();
  return trimmed.length ? trimmed : null;
}

function clampScore(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value < 0) return 0;
  if (value > 5) return 5;
  return Math.floor(value);
}

export default function AdminQuestions() {
  const [questions, setQuestions] = useState<QuestionListItem[]>([]);
  const [resultTypes, setResultTypes] = useState<ResultTypeOption[]>([]);
  const [activeSurveyVersionId, setActiveSurveyVersionId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<QuestionFormState>(newQuestionForm([], 1));

  const nextOrder = useMemo(() => {
    if (!questions.length) return 1;
    return Math.max(...questions.map((item) => item.question_order)) + 1;
  }, [questions]);

  const resultTypeIds = useMemo(() => resultTypes.map((item) => item.id), [resultTypes]);

  const load = async () => {
    setLoading(true);
    try {
      const [versionRes, resultTypeRes, questionRes] = await Promise.all([
        supabase
          .from("survey_versions")
          .select("id")
          .eq("is_active", true)
          .order("created_at", { ascending: false })
          .limit(1)
          .maybeSingle(),
        supabase
          .from("result_types")
          .select("id, code, priority, result_type_translations(locale, name)")
          .order("priority", { ascending: true }),
        supabase
          .from("survey_questions")
          .select(
            "id, question_order, is_published, hall_image_url, map_image_url, " +
              "question_translations(id, locale, hall_name, hall_description, hall_image_alt, question_text, cta_text), " +
              "question_choices(id, choice_order, choice_translations(locale, choice_text), choice_scores(result_type_id, score))",
          )
          .order("question_order", { ascending: true }),
      ]);

      if (versionRes.error) throw versionRes.error;
      if (resultTypeRes.error) throw resultTypeRes.error;
      if (questionRes.error) throw questionRes.error;

      setActiveSurveyVersionId(versionRes.data?.id ?? null);

      const loadedResultTypes = ((resultTypeRes.data ?? []) as Array<
        Pick<ResultTypeRow, "id" | "code" | "priority"> & {
          result_type_translations: Array<Pick<Tables<"result_type_translations">, "locale" | "name">>;
        }
      >).map((row) => {
        const ko = row.result_type_translations.find((item) => item.locale === "ko");
        return {
          id: row.id,
          code: row.code,
          priority: row.priority,
          displayName: ko?.name ?? row.code,
        };
      });

      const loadedQuestions = ((questionRes.data ?? []) as unknown as QuestionListItem[]).map((item) => ({
        ...item,
        question_choices: [...item.question_choices].sort((a, b) => a.choice_order - b.choice_order),
      }));

      setResultTypes(loadedResultTypes);
      setQuestions(loadedQuestions);
    } catch (error) {
      console.error(error);
      toast({ title: "문항 목록을 불러오지 못했습니다.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const openCreateDialog = () => {
    setForm(newQuestionForm(resultTypeIds, nextOrder));
    setDialogOpen(true);
  };

  const openEditDialog = (question: QuestionListItem) => {
    const translations = emptyTranslations();
    question.question_translations.forEach((item) => {
      if (!SUPPORTED_LOCALES.includes(item.locale as Locale)) return;
      const locale = item.locale as Locale;
      translations[locale] = {
        hall_name: item.hall_name,
        hall_description: item.hall_description ?? "",
        hall_image_alt: item.hall_image_alt ?? "",
        question_text: item.question_text,
        cta_text: item.cta_text ?? "",
      };
    });

    const mappedChoices = question.question_choices.map((choice) => {
      const texts = emptyChoiceTexts();
      const scores = emptyChoiceScores(resultTypeIds);

      choice.choice_translations.forEach((translation) => {
        if (!SUPPORTED_LOCALES.includes(translation.locale as Locale)) return;
        texts[translation.locale as Locale] = translation.choice_text;
      });

      choice.choice_scores.forEach((score) => {
        scores[score.result_type_id] = score.score;
      });

      return {
        id: choice.id,
        choice_order: choice.choice_order,
        texts,
        scores,
      };
    });

    setForm({
      id: question.id,
      question_order: question.question_order,
      is_published: question.is_published,
      hall_image_url: question.hall_image_url ?? "",
      map_image_url: question.map_image_url ?? "",
      translations,
      choices: mappedChoices.length ? mappedChoices : [emptyChoice(resultTypeIds, 1)],
    });
    setDialogOpen(true);
  };

  const validateForm = (): string | null => {
    if (!form.choices.length) return "선택지는 최소 1개 이상 필요합니다.";

    for (const locale of SUPPORTED_LOCALES) {
      const translation = form.translations[locale];
      if (!translation.hall_name.trim()) {
        return `${locale} 전각명은 필수입니다.`;
      }
      if (!translation.question_text.trim()) {
        return `${locale} 질문 문구는 필수입니다.`;
      }
    }

    for (const choice of form.choices) {
      for (const locale of SUPPORTED_LOCALES) {
        if (!choice.texts[locale].trim()) {
          return `선택지 ${choice.choice_order}의 ${locale} 문구는 필수입니다.`;
        }
      }
    }

    return null;
  };

  const saveQuestion = async () => {
    const validationError = validateForm();
    if (validationError) {
      toast({ title: validationError, variant: "destructive" });
      return;
    }

    setSaving(true);
    try {
      let questionId = form.id;

      if (!questionId) {
        if (!activeSurveyVersionId) {
          throw new Error("활성 설문 버전이 없습니다. survey_versions에서 is_active=true 버전을 먼저 지정하세요.");
        }
        const insertRes = await supabase
          .from("survey_questions")
          .insert({
            survey_version_id: activeSurveyVersionId,
            question_order: form.question_order,
            is_published: form.is_published,
            hall_image_url: toOptionalText(form.hall_image_url),
            map_image_url: toOptionalText(form.map_image_url),
          })
          .select("id")
          .single();
        if (insertRes.error || !insertRes.data) throw insertRes.error ?? new Error("문항 생성 실패");
        questionId = insertRes.data.id;
      } else {
        const updateRes = await supabase
          .from("survey_questions")
          .update({
            question_order: form.question_order,
            is_published: form.is_published,
            hall_image_url: toOptionalText(form.hall_image_url),
            map_image_url: toOptionalText(form.map_image_url),
          })
          .eq("id", questionId);
        if (updateRes.error) throw updateRes.error;
      }

      const translationRows = SUPPORTED_LOCALES.map((locale) => ({
        question_id: questionId,
        locale,
        hall_name: form.translations[locale].hall_name.trim(),
        hall_description: toOptionalText(form.translations[locale].hall_description),
        hall_image_alt: toOptionalText(form.translations[locale].hall_image_alt),
        question_text: form.translations[locale].question_text.trim(),
        cta_text: toOptionalText(form.translations[locale].cta_text),
      }));

      const upsertTranslationRes = await supabase
        .from("question_translations")
        .upsert(translationRows, { onConflict: "question_id,locale" });
      if (upsertTranslationRes.error) throw upsertTranslationRes.error;

      for (const choice of form.choices) {
        let choiceId = choice.id;

        if (choiceId) {
          const updateChoiceRes = await supabase
            .from("question_choices")
            .update({ choice_order: choice.choice_order })
            .eq("id", choiceId);
          if (updateChoiceRes.error) throw updateChoiceRes.error;
        } else {
          const insertChoiceRes = await supabase
            .from("question_choices")
            .insert({ question_id: questionId, choice_order: choice.choice_order })
            .select("id")
            .single();
          if (insertChoiceRes.error || !insertChoiceRes.data) throw insertChoiceRes.error ?? new Error("선택지 생성 실패");
          choiceId = insertChoiceRes.data.id;
        }

        const choiceTranslationRows = SUPPORTED_LOCALES.map((locale) => ({
          choice_id: choiceId,
          locale,
          choice_text: choice.texts[locale].trim(),
        }));

        const upsertChoiceTranslationRes = await supabase
          .from("choice_translations")
          .upsert(choiceTranslationRows, { onConflict: "choice_id,locale" });
        if (upsertChoiceTranslationRes.error) throw upsertChoiceTranslationRes.error;

        const scoreRows = resultTypeIds.map((resultTypeId) => ({
          choice_id: choiceId,
          result_type_id: resultTypeId,
          score: clampScore(choice.scores[resultTypeId] ?? 0),
        }));

        const upsertScoreRes = await supabase
          .from("choice_scores")
          .upsert(scoreRows, { onConflict: "choice_id,result_type_id" });
        if (upsertScoreRes.error) throw upsertScoreRes.error;
      }

      toast({ title: "문항이 저장되었습니다." });
      setDialogOpen(false);
      await load();
    } catch (error) {
      console.error(error);
      toast({ title: error instanceof Error ? error.message : "문항 저장에 실패했습니다.", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const deleteQuestion = async (questionId: string) => {
    if (!confirm("문항을 삭제하시겠습니까? 연결된 데이터가 있으면 삭제에 실패할 수 있습니다.")) return;
    try {
      const deleteRes = await supabase.from("survey_questions").delete().eq("id", questionId);
      if (deleteRes.error) throw deleteRes.error;
      toast({ title: "문항이 삭제되었습니다." });
      await load();
    } catch (error) {
      console.error(error);
      toast({ title: "문항 삭제에 실패했습니다.", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl font-bold">문항 관리</h1>
          <p className="text-sm text-muted-foreground">
            총 {questions.length}개 문항. 기존 선택지 삭제는 미지원(신규 추가/수정 중심)입니다.
          </p>
          {!activeSurveyVersionId && (
            <p className="mt-1 text-xs text-destructive">활성 설문 버전이 없습니다. 새 문항 생성 전에 설정이 필요합니다.</p>
          )}
        </div>
        <Button onClick={openCreateDialog}>
          <Plus className="mr-2 h-4 w-4" /> 문항 추가
        </Button>
      </div>

      {loading ? (
        <p className="text-sm text-muted-foreground">문항을 불러오는 중…</p>
      ) : (
        <div className="grid gap-2">
          {questions.map((question) => {
            const ko = question.question_translations.find((item) => item.locale === "ko");
            const translationCount = question.question_translations.length;
            return (
              <Card key={question.id}>
                <CardContent className="flex items-center justify-between py-3">
                  <div>
                    <span className="mr-3 font-mono text-xs text-muted-foreground">#{question.question_order}</span>
                    <span className="font-medium">{ko?.hall_name ?? "—"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{translationCount}/4 번역</Badge>
                    <Badge variant={question.is_published ? "default" : "outline"}>
                      {question.is_published ? "공개" : "비공개"}
                    </Badge>
                    <Button size="icon" variant="outline" onClick={() => openEditDialog(question)} aria-label="문항 수정">
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => void deleteQuestion(question.id)}
                      aria-label="문항 삭제"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] max-w-6xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{form.id ? "문항 수정" : "문항 생성"}</DialogTitle>
            <DialogDescription>다국어 질문과 선택지/배점을 저장합니다.</DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="question-order">문항 순서</Label>
              <Input
                id="question-order"
                type="number"
                min={1}
                value={form.question_order}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, question_order: Number(event.target.value) || 1 }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hall-image-url">전각 이미지 URL</Label>
              <Input
                id="hall-image-url"
                value={form.hall_image_url}
                onChange={(event) => setForm((prev) => ({ ...prev, hall_image_url: event.target.value }))}
                placeholder="https://..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="map-image-url">지도 이미지 URL</Label>
              <Input
                id="map-image-url"
                value={form.map_image_url}
                onChange={(event) => setForm((prev) => ({ ...prev, map_image_url: event.target.value }))}
                placeholder="https://..."
              />
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm">
            <Switch
              checked={form.is_published}
              onCheckedChange={(value) => setForm((prev) => ({ ...prev, is_published: value }))}
            />
            공개 상태
          </label>

          <section className="space-y-2 rounded-md border border-border p-4">
            <h2 className="text-sm font-semibold">질문 번역</h2>
            <Tabs defaultValue="ko">
              <TabsList>
                {SUPPORTED_LOCALES.map((locale) => (
                  <TabsTrigger key={locale} value={locale}>
                    {locale}
                  </TabsTrigger>
                ))}
              </TabsList>

              {SUPPORTED_LOCALES.map((locale) => (
                <TabsContent key={locale} value={locale} className="space-y-3">
                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>전각명</Label>
                      <Input
                        value={form.translations[locale].hall_name}
                        onChange={(event) =>
                          setForm((prev) => ({
                            ...prev,
                            translations: {
                              ...prev.translations,
                              [locale]: { ...prev.translations[locale], hall_name: event.target.value },
                            },
                          }))
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>이미지 대체텍스트</Label>
                      <Input
                        value={form.translations[locale].hall_image_alt}
                        onChange={(event) =>
                          setForm((prev) => ({
                            ...prev,
                            translations: {
                              ...prev.translations,
                              [locale]: { ...prev.translations[locale], hall_image_alt: event.target.value },
                            },
                          }))
                        }
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>전각 설명</Label>
                    <Textarea
                      value={form.translations[locale].hall_description}
                      onChange={(event) =>
                        setForm((prev) => ({
                          ...prev,
                          translations: {
                            ...prev.translations,
                            [locale]: { ...prev.translations[locale], hall_description: event.target.value },
                          },
                        }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>질문 문구</Label>
                    <Textarea
                      value={form.translations[locale].question_text}
                      onChange={(event) =>
                        setForm((prev) => ({
                          ...prev,
                          translations: {
                            ...prev.translations,
                            [locale]: { ...prev.translations[locale], question_text: event.target.value },
                          },
                        }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>CTA 문구</Label>
                    <Input
                      value={form.translations[locale].cta_text}
                      onChange={(event) =>
                        setForm((prev) => ({
                          ...prev,
                          translations: {
                            ...prev.translations,
                            [locale]: { ...prev.translations[locale], cta_text: event.target.value },
                          },
                        }))
                      }
                    />
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </section>

          <section className="space-y-3 rounded-md border border-border p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">선택지 및 배점</h2>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    choices: [...prev.choices, emptyChoice(resultTypeIds, prev.choices.length + 1)],
                  }))
                }
              >
                <Plus className="mr-2 h-4 w-4" /> 선택지 추가
              </Button>
            </div>

            <div className="space-y-4">
              {form.choices.map((choice, choiceIndex) => (
                <div key={choice.id ?? `new-${choiceIndex}`} className="space-y-3 rounded-md border border-border p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Label className="text-xs text-muted-foreground">선택지 순서</Label>
                      <Input
                        type="number"
                        min={1}
                        value={choice.choice_order}
                        className="w-24"
                        onChange={(event) => {
                          const value = Number(event.target.value) || 1;
                          setForm((prev) => ({
                            ...prev,
                            choices: prev.choices.map((item, index) =>
                              index === choiceIndex ? { ...item, choice_order: value } : item,
                            ),
                          }));
                        }}
                      />
                    </div>
                    {!choice.id && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            choices: prev.choices.filter((_, index) => index !== choiceIndex),
                          }))
                        }
                      >
                        삭제
                      </Button>
                    )}
                  </div>

                  <Tabs defaultValue="ko">
                    <TabsList>
                      {SUPPORTED_LOCALES.map((locale) => (
                        <TabsTrigger key={locale} value={locale}>
                          {locale}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                    {SUPPORTED_LOCALES.map((locale) => (
                      <TabsContent key={locale} value={locale}>
                        <div className="space-y-2">
                          <Label>선택지 문구</Label>
                          <Input
                            value={choice.texts[locale]}
                            onChange={(event) =>
                              setForm((prev) => ({
                                ...prev,
                                choices: prev.choices.map((item, index) =>
                                  index === choiceIndex
                                    ? {
                                        ...item,
                                        texts: { ...item.texts, [locale]: event.target.value },
                                      }
                                    : item,
                                ),
                              }))
                            }
                          />
                        </div>
                      </TabsContent>
                    ))}
                  </Tabs>

                  <div className="space-y-2">
                    <Label>결과 유형별 배점 (0~5)</Label>
                    <div className="grid gap-2 md:grid-cols-3">
                      {resultTypes.map((resultType) => (
                        <div key={resultType.id} className="space-y-1 rounded-md border border-border p-2">
                          <p className="text-xs font-medium">{resultType.displayName}</p>
                          <Input
                            type="number"
                            min={0}
                            max={5}
                            value={choice.scores[resultType.id] ?? 0}
                            onChange={(event) =>
                              setForm((prev) => ({
                                ...prev,
                                choices: prev.choices.map((item, index) =>
                                  index === choiceIndex
                                    ? {
                                        ...item,
                                        scores: {
                                          ...item.scores,
                                          [resultType.id]: Number(event.target.value) || 0,
                                        },
                                      }
                                    : item,
                                ),
                              }))
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setDialogOpen(false)} disabled={saving}>
              취소
            </Button>
            <Button type="button" onClick={() => void saveQuestion()} disabled={saving}>
              {saving ? "저장 중..." : "저장"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
