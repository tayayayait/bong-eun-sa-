import { describe, expect, it } from "vitest";
import { profileSchema } from "@/lib/validation/profile";

describe("profileSchema", () => {
  it("accepts valid payload", () => {
    const parsed = profileSchema.safeParse({
      display_name: "홍길동",
      gender_code: "M",
      age_band: "30s",
      nationality_code: "KR",
      consent_personal: true,
      consent_third_party: true,
      consent_marketing: false,
    });

    expect(parsed.success).toBe(true);
  });

  it("rejects blank name", () => {
    const parsed = profileSchema.safeParse({
      display_name: "   ",
      gender_code: "F",
      age_band: "20s",
      nationality_code: "US",
      consent_personal: true,
      consent_third_party: true,
      consent_marketing: true,
    });

    expect(parsed.success).toBe(false);
  });

  it("rejects missing required consent", () => {
    const parsed = profileSchema.safeParse({
      display_name: "Alice",
      gender_code: "X",
      age_band: "40s",
      nationality_code: "JP",
      consent_personal: false,
      consent_third_party: true,
      consent_marketing: false,
    });

    expect(parsed.success).toBe(false);
  });

  it("rejects too-short nationality code", () => {
    const parsed = profileSchema.safeParse({
      display_name: "Bob",
      gender_code: "M",
      age_band: "50s",
      nationality_code: "K",
      consent_personal: true,
      consent_third_party: true,
      consent_marketing: false,
    });

    expect(parsed.success).toBe(false);
  });
});
