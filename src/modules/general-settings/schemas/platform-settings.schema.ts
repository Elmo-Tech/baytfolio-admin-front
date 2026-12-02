import { z } from "zod";

export const platformSettingsSchema = z.object({
  platformNameAr: z.string().min(1, "اسم المنصة بالعربية مطلوب"),
  platformNameEn: z.string().min(1, "اسم المنصة بالإنجليزية مطلوب"),
  officialEmail: z.string().email("أدخل بريدًا إلكترونيًا صحيحًا"),
  defaultCurrency: z.string().min(1, "اختر العملة الافتراضية"),
  defaultLanguage: z.string().min(1, "اختر لغة الواجهة الافتراضية"),
  contractDurationMonths: z
    .number({ message: "أدخل مدة العقد" })
    .min(1, "مدة العقد يجب أن تكون شهرًا واحدًا على الأقل"),
  renewalReminderDays: z
    .number({ message: "أدخل عدد أيام التنبيه" })
    .min(0, "عدد الأيام غير صالح"),
  dailyPromotionPrice: z
    .number({ message: "أدخل سعر الترويج اليومي" })
    .min(0, "السعر غير صالح"),
  requireAdminReview: z.boolean(),
  acceptWebJoinRequests: z.boolean(),
});
