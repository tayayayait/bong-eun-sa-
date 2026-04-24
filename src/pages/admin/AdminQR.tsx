import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SUPPORTED_LOCALES, type Locale } from "@/i18n/dict";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminQR() {
  const [utm, setUtm] = useState("");
  const base = window.location.origin;

  const buildUrl = (locale: Locale) => {
    const u = new URL(`${base}/${locale}`);
    if (utm) u.searchParams.set("utm_source", utm);
    return u.toString();
  };

  const downloadSvg = (locale: Locale) => {
    const el = document.getElementById(`qr-${locale}`);
    if (!el) return;
    const blob = new Blob([new XMLSerializer().serializeToString(el)], { type: "image/svg+xml" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `bongeunsa-qr-${locale}.svg`;
    a.click();
  };

  return (
    <div className="space-y-4">
      <h1 className="font-serif text-2xl font-bold">QR 코드</h1>
      <div className="max-w-sm space-y-2">
        <Label>UTM source</Label>
        <Input value={utm} onChange={(e) => setUtm(e.target.value)} placeholder="poster_main_2026" />
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {SUPPORTED_LOCALES.map((l) => (
          <Card key={l}>
            <CardHeader className="pb-2"><CardTitle className="text-base">{l}</CardTitle></CardHeader>
            <CardContent className="flex flex-col items-center gap-3">
              <QRCodeSVG id={`qr-${l}`} value={buildUrl(l)} size={160} />
              <p className="break-all text-xs text-muted-foreground">{buildUrl(l)}</p>
              <Button variant="outline" size="sm" onClick={() => downloadSvg(l)}>SVG 저장</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
