import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/i18n/I18nProvider";
import { AGE_BANDS, AGE_BAND_LABELS, NATIONALITIES } from "@/i18n/nationalities";
import { toast } from "@/hooks/use-toast";
import { profileSchema } from "@/lib/validation/profile";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function TourProfile() {
  const { locale, t } = useI18n();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [gender, setGender] = useState<"F" | "M" | "X">("X");
  const [age, setAge] = useState<string>("");
  const [nationality, setNationality] = useState<string>(locale === "ko" ? "KR" : "");
  const [consentPersonal, setConsentPersonal] = useState(false);
  const [consentThirdParty, setConsentThirdParty] = useState(false);
  const [consentMarketing, setConsentMarketing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const goToError = (reason: string, retryTo: string) => {
    navigate(
      `/${locale}/error?reason=${encodeURIComponent(reason)}&retryTo=${encodeURIComponent(retryTo)}`,
      { replace: true },
    );
  };

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrors({});

    const parsed = profileSchema.safeParse({
      display_name: name,
      gender_code: gender,
      age_band: age,
      nationality_code: nationality,
      consent_personal: consentPersonal,
      consent_third_party: consentThirdParty,
      consent_marketing: consentMarketing,
    });

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        nextErrors[issue.path.join(".")] = t("tour.profile.required");
      });
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      const { data: activeVersion, error: activeVersionError } = await supabase
        .from("survey_versions")
        .select("id")
        .eq("is_active", true)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      if (activeVersionError) {
        goToError("network", `/${locale}/tour/profile`);
        return;
      }
      if (!activeVersion?.id) {
        goToError("survey-inactive", `/${locale}/tour`);
        return;
      }

      const [publishedQuestionRes, activeResultTypeRes] = await Promise.all([
        supabase
          .from("survey_questions")
          .select("id", { count: "exact", head: true })
          .eq("survey_version_id", activeVersion.id)
          .eq("is_published", true),
        supabase
          .from("result_types")
          .select("id", { count: "exact", head: true })
          .eq("is_active", true),
      ]);
      if (publishedQuestionRes.error || activeResultTypeRes.error) {
        goToError("network", `/${locale}/tour/profile`);
        return;
      }
      if ((publishedQuestionRes.count ?? 0) < 1 || (activeResultTypeRes.count ?? 0) < 1) {
        goToError("survey-inactive", `/${locale}/tour`);
        return;
      }

      const token = uuidv4();
      const { data: submission, error: submissionError } = await supabase
        .from("submissions")
        .insert({
          token,
          locale,
          survey_version_id: activeVersion.id,
          user_agent: navigator.userAgent,
        })
        .select("id")
        .single();

      if (submissionError || !submission) {
        throw submissionError ?? new Error("failed to create submission");
      }

      const { error: profileError } = await supabase.from("submission_profile").insert({
        submission_id: submission.id,
        display_name: parsed.data.display_name,
        gender_code: parsed.data.gender_code,
        age_band: parsed.data.age_band,
        nationality_code: parsed.data.nationality_code,
        consent_personal: true,
        consent_third_party: true,
        consent_marketing: parsed.data.consent_marketing,
      });

      if (profileError) {
        throw profileError;
      }

      localStorage.setItem("bongeunsa.token", token);
      localStorage.setItem("bongeunsa.locale", locale);
      navigate(`/${locale}/tour/questions`);
    } catch (error) {
      console.error(error);
      toast({ title: t("common.error"), variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  const consentError = errors.consent_personal || errors.consent_third_party;

  return (
    <div className="app-canvas flex flex-col">
      <Helmet>
        <title>{t("tour.profile.title")} | {t("app.title")}</title>
      </Helmet>
      <PageHeader />

      <main id="main-content" className="flex-1 px-4 py-6" tabIndex={-1}>
        <h1 className="font-serif text-xl font-bold">{t("tour.profile.title")}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t("tour.profile.desc")}</p>

        <form onSubmit={onSubmit} className="mt-6 space-y-5" aria-busy={submitting}>
          <div className="space-y-2">
            <Label htmlFor="profile-name">{t("tour.profile.name")}</Label>
            <Input
              id="profile-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={40}
              aria-invalid={Boolean(errors.display_name)}
              aria-describedby={errors.display_name ? "profile-name-error" : undefined}
            />
            {errors.display_name && (
              <p id="profile-name-error" className="text-xs text-destructive" role="alert">
                {errors.display_name}
              </p>
            )}
          </div>

          <fieldset className="space-y-2">
            <legend className="text-sm font-medium">{t("tour.profile.gender")}</legend>
            <RadioGroup
              value={gender}
              onValueChange={(value) => setGender(value as "F" | "M" | "X")}
              className="grid grid-cols-3 gap-2"
            >
              {(["F", "M", "X"] as const).map((item) => (
                <label
                  key={item}
                  htmlFor={`profile-gender-${item}`}
                  className="flex cursor-pointer items-center gap-2 rounded-md border border-border bg-card px-3 py-3"
                >
                  <RadioGroupItem value={item} id={`profile-gender-${item}`} />
                  <span className="text-sm">{t(`tour.profile.gender.${item.toLowerCase()}`)}</span>
                </label>
              ))}
            </RadioGroup>
          </fieldset>

          <div className="space-y-2">
            <Label htmlFor="profile-age">{t("tour.profile.age")}</Label>
            <Select value={age} onValueChange={setAge}>
              <SelectTrigger
                id="profile-age"
                aria-invalid={Boolean(errors.age_band)}
                aria-describedby={errors.age_band ? "profile-age-error" : undefined}
              >
                <SelectValue placeholder={t("common.select", "Select")} />
              </SelectTrigger>
              <SelectContent>
                {AGE_BANDS.map((band) => (
                  <SelectItem key={band} value={band}>
                    {AGE_BAND_LABELS[locale][band]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.age_band && (
              <p id="profile-age-error" className="text-xs text-destructive" role="alert">
                {errors.age_band}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="profile-nationality">{t("tour.profile.nationality")}</Label>
            <Select value={nationality} onValueChange={setNationality}>
              <SelectTrigger
                id="profile-nationality"
                aria-invalid={Boolean(errors.nationality_code)}
                aria-describedby={errors.nationality_code ? "profile-nationality-error" : undefined}
              >
                <SelectValue placeholder={t("tour.profile.nationality.placeholder")} />
              </SelectTrigger>
              <SelectContent>
                {NATIONALITIES.map((nationalityItem) => (
                  <SelectItem key={nationalityItem.code} value={nationalityItem.code}>
                    {nationalityItem[locale]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.nationality_code && (
              <p id="profile-nationality-error" className="text-xs text-destructive" role="alert">
                {errors.nationality_code}
              </p>
            )}
          </div>

          <fieldset
            className="space-y-3 rounded-md border border-border bg-card p-4"
            aria-describedby={consentError ? "profile-consent-error" : undefined}
          >
            <legend className="sr-only">{t("tour.profile.required", "Required")}</legend>

            <label htmlFor="consent-personal" className="flex items-start gap-3">
              <Checkbox
                id="consent-personal"
                checked={consentPersonal}
                onCheckedChange={(checked) => setConsentPersonal(Boolean(checked))}
                className="mt-0.5"
              />
              <span className="text-sm">{t("tour.profile.consent.personal")}</span>
            </label>

            <label htmlFor="consent-third-party" className="flex items-start gap-3">
              <Checkbox
                id="consent-third-party"
                checked={consentThirdParty}
                onCheckedChange={(checked) => setConsentThirdParty(Boolean(checked))}
                className="mt-0.5"
              />
              <span className="text-sm">{t("tour.profile.consent.third")}</span>
            </label>

            <label htmlFor="consent-marketing" className="flex items-start gap-3">
              <Checkbox
                id="consent-marketing"
                checked={consentMarketing}
                onCheckedChange={(checked) => setConsentMarketing(Boolean(checked))}
                className="mt-0.5"
              />
              <span className="text-sm">{t("tour.profile.consent.marketing")}</span>
            </label>

            {consentError && (
              <p id="profile-consent-error" className="text-xs text-destructive" role="alert">
                {t("tour.profile.required")}
              </p>
            )}
          </fieldset>

          <Button type="submit" size="lg" className="w-full" disabled={submitting}>
            {t("tour.profile.submit")}
          </Button>
        </form>
      </main>
    </div>
  );
}
