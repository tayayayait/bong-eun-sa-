import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { useParams } from "react-router-dom";
import {
  DEFAULT_LOCALE,
  resolveLocale,
  translate,
  type Locale,
} from "./dict";

interface I18nContextValue {
  locale: Locale;
  t: (key: string, fallback?: string) => string;
}

const I18nContext = createContext<I18nContextValue>({
  locale: DEFAULT_LOCALE,
  t: (k, f) => f ?? k,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const params = useParams<{ locale?: string }>();
  const locale: Locale = resolveLocale(params.locale);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo<I18nContextValue>(() => {
    return {
      locale,
      t: (key, fb) => translate(locale, key, fb),
    };
  }, [locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
