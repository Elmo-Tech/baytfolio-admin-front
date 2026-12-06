export const bundleCopy = {
  title: "٢. معايير الباقات وتنسيق الأثاث المجمع",
  description:
    "حوكمة تجميع الغرف المتكاملة (مثل شقق كاملة أو فلل) والخصومات التجارية.",
  badge: "البيع المجمع",
  minRoomsLabel: "الحد الأدنى لعدد الغرف في الباقة",
  minRoomsHelper: "",
  minRoomsSuffix: "غرف مستقلة على الأقل",
  maxRoomsLabel: "الحد الأقصى لعدد الغرف في الباقة",
  maxRoomsHelper: "",
  maxRoomsSuffix: "غرف كحد أقصى للباقة",
  discountPolicyLabel: "سياسة احتساب خصم الباقة",
  discountPolicyHelper: "",
  minSavingLabel: "الحد الأدنى لنسبة التوفير بالباقة",
  minSavingHelper: "نسبة توفير تشجيعية للعميل",
  minSavingSuffix: "%",
  stockStatusTitle: "إظهار حالة توفر القطع في المخزون الحي",
  stockStatusDescription:
    "إخفاء خيار شراء الباقة تلقائيًا إذا كانت إحدى الغرف الرئيسية غير متوفرة للتسليم الفوري أو التصنيع المحدد.",
};

export const mediaCopy = {
  title: "٣. المواصفات الفنية للصور والوسائط الرقمية",
  description: "إعدادات محرك المعالجة السحابية وضغط الصور وضمان الدقة العالية.",
  badge: "معالجة فورية",
  maxSizeLabel: "الحد الأقصى لحجم ملف الصورة الفردية",
  maxSizeHelper: "",
  maxSizeSuffix: "ميجابايت (الموصى به للعرض الاحترافي)",
  watermarkLabel: "سياسة تطبيق العلامات المائية (Watermark)",
  watermarkHelper: "",
  formatsLabel: "الصيغ المعتمدة والمسموح رفعها من المعارض",
};

export const governanceCopy = {
  title: "٤. حوكمة مراجعة المحتوى والرقابة اللاحقة",
  description:
    "سياسات اعتماد النشر الحي للمعارض الموثقة والتعامل مع البلاغات والمخالفات.",
  badge: "بروتوكول V1",
  publishingModeLabel: "نمط النشر المعتمد للمعارض والمصانع الموثقة",
  reportThresholdLabel: "الإيقاف التلقائي للمحتوى عند تعدد البلاغات",
  reportThresholdHelper:
    "تعليق ظهور الغرفة فور وصول عدد بلاغات محدد للتحقيق العاجل.",
  reportThresholdSuffix: "بلاغات جادة خلال 48 ساعة",
  bannedWordsTitle: "فلترة النصوص والكلمات المحظورة تلقائيًا",
  bannedWordsDescription:
    "منع أرقام الهواتف الشخصية والروابط الخارجية والألفاظ المخالفة للشروط.",
  bannedWordsLink: "عرض وتعديل قائمة الكلمات المحظورة (48 كلمة مخصصة)",
};

export const notificationsCopy = {
  gateway: {
    title: "بوابة البريد الإلكتروني",
    subtitle: "Amazon SES / High Deliverability",
    statusLabel: "متصل ويعمل",
    hostLabel: "الخادم المضيف / Host",
    senderLabel: "المرسل المعتمد الرسمي",
    protocolNote: "TLS 1.3 / DKIM Valid",
    checkConnection: "فحص الاتصال والاعتماد",
  },
  events: {
    title: "حوكمة وتوجيه الإشعارات التلقائية (Event Notification Rules)",
    description:
      "تحديد مسارات وصول الرسائل وتفعيل القنوات المعتمدة لكل حدث تشغيلي داخل منظومة BaytFolio.",
    totalLabel: "إجمالي الأحداث المعرفة:",
    totalValue: "5 أحداث مركزية",
    columns: {
      event: "الحدث التشغيلي في النظام",
      push: "Push اللوحة/تطبيق",
      email: "البريد الإلكتروني",
      sms: "رسالة SMS",
      recipients: "المستقبلون المستهدفون",
      status: "الحالة",
    },
  },
  templates: {
    title: "تخصيص قوالب التنبيهات",
    subtitle: "الهوية الموحدة للرسائل والصياغة القانونية",
    openEditor: "فتح المحرر الكامل",
    selectLabel: "اختر القالب للمعاينة والتعديل:",
    saveTemplate: "حفظ نص القالب",
    editorTitle: "محرر القالب الكامل",
    editorDescription:
      "حرّر نص القالب وتنسيقه، وستظهر التعديلات في المعاينة فور الحفظ.",
    editorSave: "حفظ التعديلات",
    editorCancel: "إلغاء",
  },
  delivery: {
    title: "سجل محاولات الإرسال الحديثة (Live Delivery Monitor)",
    subtitle: "مراقبة فورية لمحاولات الصادرة عبر البوابات مع أكواد الاستجابة.",
    refresh: "تحديث السجل",
    columns: {
      channel: "القناة",
      message: "الرسالة / الحدث",
      recipient: "المستلم",
      status: "الحالة",
      time: "التوقيت",
    },
  },
};
