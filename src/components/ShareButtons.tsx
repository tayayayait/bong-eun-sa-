import { Copy, MessageCircle, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";

interface ShareButtonsProps {
  locale: string;
  token: string;
  title: string;
  text: string;
  className?: string;
}

export function ShareButtons({ locale, token, title, text, className }: ShareButtonsProps) {
  const { t } = useI18n();
  const shareUrl = `${window.location.origin}/${locale}/share/${token}`;
  const encodedText = encodeURIComponent(text);
  const encodedUrl = encodeURIComponent(shareUrl);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast({ title: t("tour.result.copied", "Copied") });
    } catch {
      toast({ title: t("common.error", "Something went wrong."), variant: "destructive" });
    }
  };

  const openIntent = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const shareNative = async () => {
    if (!navigator.share) {
      await copyLink();
      return;
    }
    try {
      await navigator.share({ title, text, url: shareUrl });
    } catch {
      // user canceled share sheet
    }
  };

  const supportsNativeShare = typeof navigator.share === "function";

  return (
    <div className={cn("grid gap-2 sm:grid-cols-2", className)}>
      {supportsNativeShare && (
        <Button type="button" size="lg" className="sm:col-span-2" onClick={shareNative}>
          <Share2 className="h-4 w-4" />
          {t("tour.result.share", "Share result")}
        </Button>
      )}

      <Button type="button" variant="outline" onClick={copyLink}>
        <Copy className="h-4 w-4" />
        {t("tour.result.copy", "Copy link")}
      </Button>

      <Button
        type="button"
        variant="outline"
        aria-label="Share to X (opens in new tab)"
        onClick={() => openIntent(`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`)}
      >
        X / Twitter
      </Button>

      <Button
        type="button"
        variant="outline"
        className={supportsNativeShare ? "sm:col-span-2" : "sm:col-span-1"}
        aria-label="Share to Kakao (opens in new tab)"
        onClick={() => openIntent(`https://sharer.kakao.com/talk/friends/picker/link?url=${encodedUrl}`)}
      >
        <MessageCircle className="h-4 w-4" />
        Kakao
      </Button>
    </div>
  );
}
