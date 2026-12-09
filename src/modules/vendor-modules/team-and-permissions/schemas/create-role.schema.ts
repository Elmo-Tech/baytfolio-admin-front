import { z } from "zod";

export const createRoleSchema = z.object({
  name: z.string().min(1, "اسم الدور مطلوب"),
  description: z.string(),
  permissions: z.array(z.string()),
});

export type CreateRoleValues = z.infer<typeof createRoleSchema>;
