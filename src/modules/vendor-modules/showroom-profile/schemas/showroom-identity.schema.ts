import { z } from "zod";

export const showroomIdentitySchema = z.object({
  showroomName: z.string().min(1, "اسم المعرض مطلوب"),
  activityType: z.string().min(1, "نوع النشاط مطلوب"),
  about: z
    .string()
    .min(1, "نبذة عن المعرض مطلوبة")
    .max(500, "النبذة بحد أقصى 500 حرف"),
  phone: z.string().min(1, "رقم الهاتف مطلوب"),
  whatsapp: z.string().min(1, "رقم الواتساب مطلوب"),
});
