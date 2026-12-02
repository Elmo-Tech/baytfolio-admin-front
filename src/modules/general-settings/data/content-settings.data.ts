import type {
  ContentSettingsValues,
  ImageFormatOption,
  PublishingModeOption,
  SelectOption,
} from "../types/general-settings.types";

export const contentSettingsDefaults: ContentSettingsValues = {
  minRoomImages: 3,
  maxRoomImages: 10,
  requireItemPricing: true,
  requireProductDimensions: true,
  minRoomDescriptionLength: 50,
  minBundleRooms: 2,
  maxBundleRooms: 6,
  bundleDiscountPolicy: "percent-of-items-total",
  minBundleSavingPercent: 10,
  showLiveStockStatus: true,
  maxImageSizeMb: 8,
  watermarkPolicy: "block-external-generate-code",
  allowedFormats: ["jpg", "png", "webp"],
  publishingMode: "live-with-post-review",
  autoSuspendReportThreshold: 5,
  bannedWordsFilterEnabled: true,
};

export const bundleDiscountPolicyOptions: SelectOption[] = [
  {
    value: "percent-of-items-total",
    label: "نسبة مئوية من إجمالي أسعار القطع الفردية",
  },
  { value: "fixed-amount", label: "قيمة ثابتة على إجمالي الباقة" },
];

export const watermarkPolicyOptions: SelectOption[] = [
  {
    value: "block-external-generate-code",
    label: "منع العلامات المائية الخارجية نهائيًا وتوليد كود الحماية برمجيًا",
  },
  { value: "allow-platform-only", label: "السماح بعلامة المنصة الموحدة فقط" },
];

export const imageFormatOptions: ImageFormatOption[] = [
  { key: "jpg", label: "JPG / JPEG", description: "شائع الاستخدام" },
  { key: "png", label: "PNG 24", description: "جودة غير مضغوطة" },
  { key: "webp", label: "WEBP", description: "المفضل للمنصة" },
  { key: "heic", label: "HEIC / HEIF", description: "تنسيقات Apple الخام" },
];

export const publishingModeOptions: PublishingModeOption[] = [
  {
    value: "live-with-post-review",
    title: "نشر مباشر مع رقابة لاحقة",
    description:
      "تظهر الغرف فور رفعها من قبل المعارض المعتمدة وتدخل مسار التدقيق الروتيني لدى فريق المراجعة خلال 24 ساعة (معيار V1 المعتمد لسرعة الإطلاق).",
    footnote: "النمط النشط في بيئة الإنتاج",
  },
  {
    value: "pre-review",
    title: "مراجعة وموافقة مسبقة لكافة الغرف",
    description:
      "تبقى أي غرفة جديدة في حالة (مسودة قيد المراجعة) ولا تظهر للجمهور إلا بعد إقرار المشرف اليدوي عليها.",
    footnote: "يؤدي لتأخير إطلاق الحملات التسويقية",
  },
];

export const contentStandardsDisplay = {
  compliancePercent: 94,
  complianceTitle: "نسبة التزام المعارض الحالية",
  complianceSubtitle: "معدل امتثال مرتفع جدًا لمعايير V1",
  standardSize: {
    dimensions: "1600 × 1200 px",
    ratioLabel: "نسبة العرض للارتفاع 4:3",
    minSizeLabel: "الحد الأدنى المقبول",
    minSize: "1024 × 768 px",
    colorSpaceLabel: "مساحة اللون",
    colorSpace: "sRGB Rec. 709",
    maxFileSizeLabel: "الحد الأقصى لوزن الملف",
    maxFileSize: "8.0 MB",
  },
};
