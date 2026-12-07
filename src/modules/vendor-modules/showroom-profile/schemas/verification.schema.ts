import { z } from "zod";

export const verificationRequestSchema = z.object({
  plan: z.enum(["one-month", "three-months", "full-year", "custom"]),
  customMonths: z
    .number()
    .int("عدد الشهور يجب أن يكون عددًا صحيحًا.")
    .min(1, "الحد الأدنى شهر واحد.")
    .max(24, "الحد الأقصى 24 شهرًا."),
});

export type VerificationRequestValues = z.infer<
  typeof verificationRequestSchema
>;
