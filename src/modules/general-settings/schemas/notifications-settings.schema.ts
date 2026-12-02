import { z } from "zod";

export const notificationsSettingsSchema = z.object({
  smtpHost: z.string().min(1, "الخادم المضيف مطلوب"),
  senderIdentity: z.string().min(1, "المرسل المعتمد مطلوب"),
  selectedTemplate: z.string().min(1, "اختر القالب"),
});
