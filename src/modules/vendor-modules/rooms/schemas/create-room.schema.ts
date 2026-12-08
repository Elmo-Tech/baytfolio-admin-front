import { z } from "zod";

export const createRoomSchema = z.object({
  name: z.string().min(1, "اسم الغرفة مطلوب"),
  category: z.string().min(1, "التصنيف الرئيسي مطلوب"),
  subcategory: z.string(),
  sku: z.string(),
  warranty: z.string().min(1, "مدة الضمان المعتمد مطلوبة"),
  about: z
    .string()
    .min(1, "نبذة عن الغرفة مطلوبة")
    .max(600, "النبذة بحد أقصى 600 حرف"),
  price: z.number().min(1, "السعر الحالي مطلوب"),
  discountType: z.enum(["none", "fixed", "percentage"]),
  discountValue: z.number().min(0, "قيمة الخصم لا يمكن أن تكون سالبة"),
  availability: z.enum(["available", "unavailable"]),
  preparationDays: z.number().min(1, "مدة التجهيز مطلوبة"),
});
