import { afterEach, describe, expect, it } from "vitest";
import { DEFAULT_LOCALE, dictionaries, resolveLocale, translate } from "@/i18n/dict";

const PHASE2_TEST_KEY = "phase2.test.only";

afterEach(() => {
  delete dictionaries.ko[PHASE2_TEST_KEY];
  delete dictionaries.en[PHASE2_TEST_KEY];
});

describe("i18n fallback", () => {
  it("falls back unsupported locale to default locale", () => {
    expect(resolveLocale("fr")).toBe(DEFAULT_LOCALE);
  });

  it("falls back missing locale key to default dictionary key", () => {
    dictionaries.ko[PHASE2_TEST_KEY] = "ko-fallback";
    delete dictionaries.en[PHASE2_TEST_KEY];

    expect(translate("en", PHASE2_TEST_KEY)).toBe("ko-fallback");
  });

  it("falls back to explicit fallback text when key is missing in all dictionaries", () => {
    expect(translate("en", "missing.key.for.phase2", "fallback-text")).toBe("fallback-text");
  });
});
