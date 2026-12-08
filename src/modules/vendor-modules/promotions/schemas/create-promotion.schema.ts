import { z } from "zod";

export const createPromotionSchema = z.object({
  itemType: z.enum(["room", "package"]),
  itemIds: z.array(z.string()).min(1, "اختر عنصرًا واحدًا على الأقل"),
  promotionType: z.enum(["banner", "featured"]),
  days: z.number().min(1, "عدد الأيام مطلوب"),
});

export type CreatePromotionValues = z.infer<typeof createPromotionSchema>;
