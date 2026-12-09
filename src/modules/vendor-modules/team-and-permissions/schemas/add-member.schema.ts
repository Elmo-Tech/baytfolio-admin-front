import { z } from "zod";

export const addMemberSchema = z.object({
  name: z.string().min(1, "الاسم الكامل مطلوب"),
  email: z
    .string()
    .min(1, "البريد الإلكتروني مطلوب")
    .email("بريد إلكتروني غير صالح"),
  role: z.enum(["owner", "manager", "content-editor", "reviews-manager"]),
  status: z.enum(["active", "inactive"]),
});

export type AddMemberValues = z.infer<typeof addMemberSchema>;
