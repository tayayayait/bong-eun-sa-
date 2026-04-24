import { z } from "zod";

export const profileSchema = z.object({
  display_name: z.string().trim().min(1).max(40),
  gender_code: z.enum(["F", "M", "X"]),
  age_band: z.string().min(1),
  nationality_code: z.string().min(2).max(8),
  consent_personal: z.literal(true),
  consent_third_party: z.literal(true),
  consent_marketing: z.boolean(),
});

export type ProfileInput = z.infer<typeof profileSchema>;
