import { Radio, Scale, SlidersHorizontal } from "lucide-react";

import type {
  GeneralSettingsTabKey,
  SettingsTabDefinition,
} from "../types/general-settings.types";

export const generalSettingsFormIds: Record<GeneralSettingsTabKey, string> = {
  platform: "general-settings-platform-form",
  content: "general-settings-content-form",
  notifications: "general-settings-notifications-form",
};

export const generalSettingsTabs: SettingsTabDefinition[] = [
  {
    value: "platform",
    label: "إعدادات المنصة والتفعيل",
    icon: SlidersHorizontal,
  },
  {
    value: "content",
    label: "معايير المحتوى والنشر",
    icon: Scale,
    showActiveDot: true,
  },
  {
    value: "notifications",
    label: "الإشعارات وبوابات الإرسال",
    icon: Radio,
  },
];

export const generalSettingsCopy = {
  pageTitle: "الإعدادات العامة",
  pageBadge: "النظام المركزي v1.2",
  pageDescription:
    "ضبط المعايير التشغيلية لمنظومة BaytFolio وقواعد النشر وبيانات التواصل الرسمية وتوثيق المعارض.",
  saveChanges: "حفظ التعديلات",
  cancelChanges: "إلغاء التغييرات",
  saved: "تم الحفظ",
};

export const platformCopy = {
  identity: {
    title: "معلومات وهوية المنصة الأساسية",
    description:
      "تحديد التسميات النظامية، النطاق الزمني، واللغات المعتمدة في كافة عقود وواجهات المنظومة.",
    badge: "نظام موحد",
    nameArLabel: "اسم المنصة بالعربية",
    nameArHelper: "الاسم الرسمي المعتمد في الفواتير وسندات التسجيل.",
    nameEnLabel: "اسم المنصة بالإنجليزية",
    nameEnHelper: "يستخدم في البريد التلقائي ومصادقات الـ API.",
    emailLabel: "البريد الإلكتروني الرسمي للمنظومة",
    emailHelper: "مخصص لاستقبال الإشعارات وعناوين الرد الرسمية.",
    currencyLabel: "العملة الافتراضية للنظام",
    currencyHelper: "أساس تسعير الباقات ورسوم الترويج اليومية.",
    languageLabel: "لغة الواجهة الافتراضية",
    languageHelper: "اللغة المرجعية الافتراضية لأصحاب المعارض الجدد.",
  },
  joining: {
    title: "ضوابط الانضمام والاشتراكات التجارية",
    description:
      "إدارة القواعد الإلزامية لقبول المعارض، دورة حياة العقود، ومعدلات تسعير الترويج.",
    badge: "الحوكمة التجارية",
    contractDurationLabel: "مدة العقد الافتراضية للمعارض",
    contractDurationSuffix: "شهر ميلادي",
    contractDurationHelper:
      "فترة الترخيص المبدئية عند قبول طلب التوثيق التجاري.",
    renewalReminderLabel: "تنبيهات استحقاق التجديد",
    renewalReminderSuffix: "يومًا قبل الانتهاء",
    renewalReminderHelper: "إرسال إشعار تلقائي لمدير المعرض ومسؤول المبيعات.",
    promotionPriceLabel: "سعر الترويج اليومي للغرفة",
    promotionPriceSuffix: "ج.م / اليوم",
    promotionPriceHelper:
      "القيمة الافتراضية لحملات الظهور المميز في المنصة الأولى.",
    adminReviewTitle: "مراجعة المشرف الإلزامية قبل التفعيل",
    adminReviewDescription:
      'تجميد حساب المعرض الجديد في مرحلة "قيد المراجعة" حتى التحقق من السجل التجاري والبطاقة الضريبية يدويًا.',
    adminReviewFootnote: "لحماية جودة البيانات العقارية",
    webJoinTitle: "استقبال طلبات الانضمام عبر واجهة الويب",
    webJoinDescription:
      "إتاحة استمارة التسجيل العام للمصانع والمعارض وإدراج الطلبات مباشرة في لوحة الفحص التشغيلي.",
    webJoinFootnote: "تظهر الطلبات مباشرة في قائمة الانتظار الحالية",
  },
};

export const contentCopy = {
  qualityCard: {
    title: "معايير فحص العرض الرقمي",
    badge: "مؤشر الجودة الصارم",
    description:
      "تضمن هذه الضوابط اتساق الهوية البصرية لمعارض الأثاث والمصانع المسجلة في المنظومة، مع تدقيق أبعاد الصور والتسعير الشفاف لكل غرفة وباقة.",
    approvalNote: "تخضع التعديلات لمصادقة رئيس قسم العمليات الفنية.",
  },
  sizeCard: {
    title: "المقاس النموذجي للغرف المنشورة",
    badge: "المعيار الذهبي",
  },
  roomPolicy: {
    title: "١. سياسات وضوابط نشر الغرف الفردية",
    description:
      "تحديد أدنى المتطلبات البصرية والمعلوماتية لقبول نشر أي غرفة جديدة.",
    badge: "إلزامي للمنصة",
    minImagesLabel: "الحد الأدنى لصور الغرفة",
    minImagesHelper: "عدد الصور المطلوبة لإتاحة حفظ ونشر مساحة الغرفة.",
    minImagesSuffix: "صور كحد أدنى للنشر",
    maxImagesLabel: "الحد الأقصى لصور الغرفة",
    maxImagesHelper: "لمنع ثقل تحميل الصفحات وضبط كفاءة استعراض العميل.",
    maxImagesSuffix: "صور كحد أقصى مسموح",
    itemPricingTitle: "إلزامية تسعير القطع الفردية داخل الغرفة",
    itemPricingDescription:
      "إلزام المعرض بتحديد سعر كل قطعة أثاث مربوطة بالغرفة قبل إتاحة النشر ومنع الغرف مجهولة التسعير.",
    dimensionsTitle: "إلزامية إضافة أبعاد ومقاسات المنتجات",
    dimensionsDescription:
      "توفير الطول والعرض والارتفاع بالسنتيمتر لتقليل نزاعات المقاسات مع المشترين.",
    descriptionLengthLabel: "وصف الغرفة وتفاصيل الأسلوب الديكوري",
    descriptionLengthHelper:
      "الحد الأدنى لعدد الحروف في حقل شرح الطراز (نيوكلاسيك، مودرن، بوهيمي...).",
    descriptionLengthSuffix: "حرفًا على الأقل",
  },
};
