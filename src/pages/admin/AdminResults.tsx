import { useEffect, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { SUPPORTED_LOCALES, type Locale } from "@/i18n/dict";
import { toast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

type ResultTypeRow = Tables<"result_types">;
type ResultTypeTranslationRow = Tables<"result_type_translations">;

interface ResultListItem extends Pick<ResultTypeRow, "id" | "code" | "priority" | "is_active" | "result_image_url" | "share_image_url"> {
  result_type_translations: Pick<
    ResultTypeTranslationRow,
    "locale" | "name" | "short_summary" | "detailed_description" | "share_text" | "recommended_halls"
  >[];
}

interface ResultTranslationForm {
  name: string;
  short_summary: string;
  detailed_description: string;
  share_text: string;
  recommended_halls: string;
}

interface ResultFormState {
  id?: string;
  code: string;
  priority: number;
  is_active: boolean;
  result_image_url: string;
  share_image_url: string;
  translations: Record<Locale, ResultTranslationForm>;
}

function emptyTranslations(): Record<Locale, ResultTranslationForm> {
  return SUPPORTED_LOCALES.reduce(
    (acc, locale) => {
      acc[locale] = {
        name: "",
        short_summary: "",
        detailed_description: "",
        share_text: "",
        recommended_halls: "",
      };
      return acc;
    },
    {} as Record<Locale, ResultTranslationForm>,
  );
}

function emptyResultForm(nextPriority: number): ResultFormState {
  return {
    code: "",
    priority: nextPriority,
    is_active: false,
    result_image_url: "",
    share_image_url: "",
    translations: emptyTranslations(),
  };
}

function toOptionalText(value: string): string | null {
  const trimmed = value.trim();
  return trimmed.length ? trimmed : null;
}

export default function AdminResults() {
  const [items, setItems] = useState<ResultListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<ResultFormState>(emptyResultForm(1));

  const nextPriority = items.length ? Math.max(...items.map((item) => item.priority)) + 1 : 1;

  const load = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("result_types")
        .select(
          "id, code, priority, is_active, result_image_url, share_image_url, " +
            "result_type_translations(locale, name, short_summary, detailed_description, share_text, recommended_halls)",
        )
        .order("priority", { ascending: true });
      if (error) throw error;
      setItems((data ?? []) as unknown as ResultListItem[]);
    } catch (error) {
      console.error(error);
      toast({ title: "결과 유형 목록을 불러오지 못했습니다.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const openCreateDialog = () => {
    setForm(emptyResultForm(nextPriority));
    setDialogOpen(true);
  };

  const openEditDialog = (item: ResultListItem) => {
    const translations = emptyTranslations();
    item.result_type_translations.forEach((translation) => {
      if (!SUPPORTED_LOCALES.includes(translation.locale as Locale)) return;
      const locale = translation.locale as Locale;
      translations[locale] = {
        name: translation.name,
        short_summary: translation.short_summary ?? "",
        detailed_description: translation.detailed_description ?? "",
        share_text: translation.share_text ?? "",
        recommended_halls: translation.recommended_halls ?? "",
      };
    });

    setForm({
      id: item.id,
      code: item.code,
      priority: item.priority,
      is_active: item.is_active,
      result_image_url: item.result_image_url ?? "",
      share_image_url: item.share_image_url ?? "",
      translations,
    });
    setDialogOpen(true);
  };

  const validateForm = (): string | null => {
    if (!form.code.trim()) return "결과 코드(code)는 필수입니다.";

    for (const locale of SUPPORTED_LOCALES) {
      if (!form.translations[locale].name.trim()) {
        return `${locale} 결과명은 필수입니다.`;
      }
    }

    return null;
  };

  const save = async () => {
    const validationError = validateForm();
    if (validationError) {
      toast({ title: validationError, variant: "destructive" });
      return;
    }

    setSaving(true);
    try {
      let resultTypeId = form.id;

      if (!resultTypeId) {
        const insertRes = await supabase
          .from("result_types")
          .insert({
            code: form.code.trim(),
            priority: form.priority,
            is_active: form.is_active,
            result_image_url: toOptionalText(form.result_image_url),
            share_image_url: toOptionalText(form.share_image_url),
          })
          .select("id")
          .single();
        if (insertRes.error || !insertRes.data) throw insertRes.error ?? new Error("결과 유형 생성 실패");
        resultTypeId = insertRes.data.id;
      } else {
        const updateRes = await supabase
          .from("result_types")
          .update({
            code: form.code.trim(),
            priority: form.priority,
            is_active: form.is_active,
            result_image_url: toOptionalText(form.result_image_url),
            share_image_url: toOptionalText(form.share_image_url),
          })
          .eq("id", resultTypeId);
        if (updateRes.error) throw updateRes.error;
      }

      const translationRows = SUPPORTED_LOCALES.map((locale) => ({
        result_type_id: resultTypeId,
        locale,
        name: form.translations[locale].name.trim(),
        short_summary: toOptionalText(form.translations[locale].short_summary),
        detailed_description: toOptionalText(form.translations[locale].detailed_description),
        share_text: toOptionalText(form.translations[locale].share_text),
        recommended_halls: toOptionalText(form.translations[locale].recommended_halls),
      }));

      const upsertRes = await supabase
        .from("result_type_translations")
        .upsert(translationRows, { onConflict: "result_type_id,locale" });
      if (upsertRes.error) throw upsertRes.error;

      toast({ title: "결과 유형이 저장되었습니다." });
      setDialogOpen(false);
      await load();
    } catch (error) {
      console.error(error);
      toast({ title: error instanceof Error ? error.message : "결과 유형 저장에 실패했습니다.", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id: string) => {
    if (!confirm("결과 유형을 삭제하시겠습니까? 연결된 응답/배점 데이터가 있으면 실패할 수 있습니다.")) return;
    try {
      const { error } = await supabase.from("result_types").delete().eq("id", id);
      if (error) throw error;
      toast({ title: "결과 유형이 삭제되었습니다." });
      await load();
    } catch (error) {
      console.error(error);
      toast({ title: "결과 유형 삭제에 실패했습니다.", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl font-bold">결과 유형</h1>
          <p className="text-sm text-muted-foreground">결과 카드/공유 문구를 다국어로 관리합니다.</p>
        </div>
        <Button onClick={openCreateDialog}>
          <Plus className="mr-2 h-4 w-4" /> 결과 유형 추가
        </Button>
      </div>

      {loading ? (
        <p className="text-sm text-muted-foreground">결과 유형을 불러오는 중…</p>
      ) : (
        <div className="grid gap-3">
          {items.map((item) => {
            const ko = item.result_type_translations.find((translation) => translation.locale === "ko");
            return (
              <Card key={item.id}>
                <CardHeader className="space-y-0 pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-base">{ko?.name ?? item.code}</CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">우선순위 {item.priority}</Badge>
                      <Badge variant={item.is_active ? "default" : "secondary"}>
                        {item.is_active ? "공개" : "비공개"}
                      </Badge>
                      <Button size="icon" variant="outline" onClick={() => openEditDialog(item)} aria-label="결과 유형 수정">
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="outline" onClick={() => void remove(item.id)} aria-label="결과 유형 삭제">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">{ko?.short_summary ?? "요약 없음"}</CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] max-w-5xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{form.id ? "결과 유형 수정" : "결과 유형 생성"}</DialogTitle>
            <DialogDescription>결과 정보와 공유 문구를 저장합니다.</DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="result-code">코드</Label>
              <Input
                id="result-code"
                value={form.code}
                onChange={(event) => setForm((prev) => ({ ...prev, code: event.target.value }))}
                placeholder="arahant"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="result-priority">우선순위</Label>
              <Input
                id="result-priority"
                type="number"
                min={0}
                value={form.priority}
                onChange={(event) => setForm((prev) => ({ ...prev, priority: Number(event.target.value) || 0 }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="result-image-url">결과 이미지 URL</Label>
              <Input
                id="result-image-url"
                value={form.result_image_url}
                onChange={(event) => setForm((prev) => ({ ...prev, result_image_url: event.target.value }))}
                placeholder="https://..."
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="share-image-url">공유 이미지 URL</Label>
              <Input
                id="share-image-url"
                value={form.share_image_url}
                onChange={(event) => setForm((prev) => ({ ...prev, share_image_url: event.target.value }))}
                placeholder="https://..."
              />
            </div>
            <label className="flex items-center gap-2 text-sm md:pt-8">
              <Switch
                checked={form.is_active}
                onCheckedChange={(value) => setForm((prev) => ({ ...prev, is_active: value }))}
              />
              공개 상태
            </label>
          </div>

          <section className="space-y-2 rounded-md border border-border p-4">
            <h2 className="text-sm font-semibold">다국어 텍스트</h2>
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
                  <div className="space-y-2">
                    <Label>결과명</Label>
                    <Input
                      value={form.translations[locale].name}
                      onChange={(event) =>
                        setForm((prev) => ({
                          ...prev,
                          translations: {
                            ...prev.translations,
                            [locale]: { ...prev.translations[locale], name: event.target.value },
                          },
                        }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>요약</Label>
                    <Textarea
                      value={form.translations[locale].short_summary}
                      onChange={(event) =>
                        setForm((prev) => ({
                          ...prev,
                          translations: {
                            ...prev.translations,
                            [locale]: { ...prev.translations[locale], short_summary: event.target.value },
                          },
                        }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>상세 설명</Label>
                    <Textarea
                      value={form.translations[locale].detailed_description}
                      onChange={(event) =>
                        setForm((prev) => ({
                          ...prev,
                          translations: {
                            ...prev.translations,
                            [locale]: { ...prev.translations[locale], detailed_description: event.target.value },
                          },
                        }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>공유 문구</Label>
                    <Textarea
                      value={form.translations[locale].share_text}
                      onChange={(event) =>
                        setForm((prev) => ({
                          ...prev,
                          translations: {
                            ...prev.translations,
                            [locale]: { ...prev.translations[locale], share_text: event.target.value },
                          },
                        }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>추천 전각</Label>
                    <Textarea
                      value={form.translations[locale].recommended_halls}
                      onChange={(event) =>
                        setForm((prev) => ({
                          ...prev,
                          translations: {
                            ...prev.translations,
                            [locale]: { ...prev.translations[locale], recommended_halls: event.target.value },
                          },
                        }))
                      }
                    />
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </section>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setDialogOpen(false)} disabled={saving}>
              취소
            </Button>
            <Button type="button" onClick={() => void save()} disabled={saving}>
              {saving ? "저장 중..." : "저장"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
