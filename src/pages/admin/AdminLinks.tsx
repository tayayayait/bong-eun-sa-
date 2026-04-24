import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trash2, Plus } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { SUPPORTED_LOCALES } from "@/i18n/dict";

interface Row {
  id: string;
  url: string;
  display_order: number;
  is_active: boolean;
  shortcut_link_translations: { locale: string; label: string }[];
}

export default function AdminLinks() {
  const [rows, setRows] = useState<Row[]>([]);
  const load = async () => {
    const { data } = await supabase
      .from("shortcut_links")
      .select("id, url, display_order, is_active, shortcut_link_translations(locale, label)")
      .order("display_order");
    setRows((data as unknown as Row[] | null) ?? []);
  };
  useEffect(() => { load(); }, []);

  const update = async (id: string, patch: { url?: string; is_active?: boolean; display_order?: number }) => {
    await supabase.from("shortcut_links").update(patch).eq("id", id);
    load();
  };
  const updateLabel = async (linkId: string, locale: string, label: string) => {
    await supabase.from("shortcut_link_translations").upsert(
      { shortcut_link_id: linkId, locale, label },
      { onConflict: "shortcut_link_id,locale" },
    );
  };
  const add = async () => {
    const { data } = await supabase
      .from("shortcut_links")
      .insert({ url: "https://", display_order: rows.length + 1 })
      .select("id")
      .single();
    if (data) {
      await Promise.all(SUPPORTED_LOCALES.map((l) =>
        supabase.from("shortcut_link_translations").insert({ shortcut_link_id: data.id, locale: l, label: "New link" })
      ));
      load();
    }
  };
  const remove = async (id: string) => {
    if (!confirm("삭제하시겠습니까?")) return;
    await supabase.from("shortcut_links").delete().eq("id", id);
    load();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl font-bold">바로가기 관리</h1>
        <Button onClick={add}><Plus className="mr-2 h-4 w-4" />추가</Button>
      </div>
      {rows.map((r) => (
        <Card key={r.id}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">순서 {r.display_order}</CardTitle>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Switch checked={r.is_active} onCheckedChange={(v) => update(r.id, { is_active: v })} />
                <span className="text-xs">{r.is_active ? "공개" : "숨김"}</span>
              </div>
              <Button size="icon" variant="ghost" onClick={() => remove(r.id)}><Trash2 className="h-4 w-4" /></Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <Label>URL</Label>
              <Input defaultValue={r.url} onBlur={(e) => update(r.id, { url: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {SUPPORTED_LOCALES.map((l) => {
                const tr = r.shortcut_link_translations.find((x) => x.locale === l);
                return (
                  <div key={l}>
                    <Label className="text-xs">{l}</Label>
                    <Input defaultValue={tr?.label ?? ""} onBlur={(e) => updateLabel(r.id, l, e.target.value)} />
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
