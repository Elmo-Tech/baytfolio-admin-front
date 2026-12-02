import { z } from "zod";

export const contentSettingsSchema = z.object({
  minRoomImages: z
    .number({ message: "أدخل الحد الأدنى لصور الغرفة" })
    .min(1, "الحد الأدنى يجب أن يكون صورة واحدة على الأقل"),
  maxRoomImages: z
    .number({ message: "أدخل الحد الأقصى لصور الغرفة" })
    .min(1, "الحد الأقصى غير صالح"),
  requireItemPricing: z.boolean(),
  requireProductDimensions: z.boolean(),
  minRoomDescriptionLength: z
    .number({ message: "أدخل الحد الأدنى لعدد الحروف" })
    .min(0, "عدد الحروف غير صالح"),
  minBundleRooms: z
    .number({ message: "أدخل الحد الأدنى لعدد الغرف في الباقة" })
    .min(1, "الحد الأدنى غير صالح"),
  maxBundleRooms: z
    .number({ message: "أدخل الحد الأقصى لعدد الغرف في الباقة" })
    .min(1, "الحد الأقصى غير صالح"),
  bundleDiscountPolicy: z.string().min(1, "اختر سياسة احتساب خصم الباقة"),
  minBundleSavingPercent: z
    .number({ message: "أدخل الحد الأدنى لنسبة التوفير" })
    .min(0, "النسبة غير صالحة")
    .max(100, "النسبة لا تتجاوز 100%"),
  showLiveStockStatus: z.boolean(),
  maxImageSizeMb: z
    .number({ message: "أدخل الحد الأقصى لحجم ملف الصورة" })
    .min(1, "الحجم غير صالح"),
  watermarkPolicy: z.string().min(1, "اختر سياسة العلامات المائية"),
  allowedFormats: z.array(z.string()),
  publishingMode: z.enum(["live-with-post-review", "pre-review"]),
  autoSuspendReportThreshold: z
    .number({ message: "أدخل عدد البلاغات" })
    .min(1, "عدد البلاغات غير صالح"),
  bannedWordsFilterEnabled: z.boolean(),
});
