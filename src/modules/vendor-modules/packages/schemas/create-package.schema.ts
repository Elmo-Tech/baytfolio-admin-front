import { z } from "zod";

export const createPackageSchema = z.object({
  name: z.string().min(1, "اسم الباقة مطلوب"),
  sku: z.string(),
  about: z.string().min(1, "نبذة عن الباقة مطلوبة"),
  price: z.number().min(1, "سعر الباقة مطلوب"),
});
