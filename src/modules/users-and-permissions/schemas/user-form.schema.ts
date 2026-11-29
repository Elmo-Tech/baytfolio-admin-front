import { z } from "zod";

const userFields = {
  name: z.string().trim().min(1, "الاسم حقل إلزامي."),
  email: z.email("أدخل بريداً إلكترونياً صحيحاً."),
  role: z.enum([
    "super_admin",
    "commercial_admin",
    "operations",
    "cms_admin",
    "moderator",
  ]),
  status: z.enum(["active", "suspended"]),
};

export const createUserSchema = z.object({
  ...userFields,
  password: z.string().min(8, "كلمة المرور يجب ألا تقل عن 8 أحرف."),
});

export const updateUserSchema = z.object({
  ...userFields,
  password: z.string(),
});

export type UserFormValues = z.infer<typeof updateUserSchema>;
