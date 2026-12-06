import type {
  DeliveryAttempt,
  NotificationEvent,
  NotificationsSettingsValues,
  SelectOption,
} from "../types/general-settings.types";

export const notificationsSettingsDefaults: NotificationsSettingsValues = {
  smtpHost: "email-smtp.eu-west-1.amazonaws.com:587",
  senderIdentity: "BaytFolio <noreply@baytfolio.com>",
  selectedTemplate: "onboarding-success",
};

export const templateOptions: SelectOption[] = [
  {
    value: "onboarding-success",
    label: "قالب: إشعار اعتماد تسجيل معرض جديد (Onboarding Success)",
  },
  {
    value: "contract-expiry",
    label: "قالب: تنبيه اقتراب انتهاء العقد التجاري",
  },
];

export const notificationEvents: NotificationEvent[] = [
  {
    key: "showroom-join-request",
    title: "طلب انضمام معرض جديد",
    description: "عند إرسال طلب اعتماد تاجر جديد مع السجل التجاري",
    channels: { push: true, email: true, sms: false },
    recipientsTitle: "operations@baytfolio.com",
    recipientsDetail: "مشرفو عمليات المعارض",
    status: "نشط",
  },
  {
    key: "showroom-approved",
    title: "اعتماد وتفعيل حساب المعرض (Approved)",
    description: "فور تغيير الحالة إلى معتمد وإنشاء بيانات الدخول",
    channels: { push: true, email: true, sms: true },
    recipientsTitle: "المالك المسجل للمعرض",
    recipientsDetail: "رابط تفعيل كلمة المرور عبر SMS + إيميل رسمي",
    status: "نشط",
  },
  {
    key: "contract-expiry-near",
    title: "اقتراب انتهاء عقد المعرض التجاري",
    description: "تنطلق التنبيهات تلقائيًا قبل 30 يومًا وقبل 7 أيام",
    channels: { push: true, email: true, sms: false },
    recipientsTitle: "مدير المعرض + فريق المبيعات",
    recipientsDetail: "لوحة تحكم المعرض & commercial@baytfolio.com",
    status: "نشط",
  },
  {
    key: "promotion-request-review",
    title: "طلب ترويج جديد قيد المراجعة",
    description: "عند قيام مصنع برفع طلب حملة إعلانية أو تثبيت باقة",
    channels: { push: true, email: true, sms: false },
    recipientsTitle: "مشرفو قسم الترويج التجاري",
    recipientsDetail: "تنبيه عاجل في لوحة التحكم الإدارية",
    status: "نشط",
  },
  {
    key: "room-suspended-reports",
    title: "تعليق أو إيقاف غرفة بسبب البلاغات",
    description: "إجراء تنظيمي فوري عند تجاوز مؤشر الشكاوى الحد المسموح",
    channels: { push: true, email: true, sms: true },
    recipientsTitle: "إدارة المعرض المخالف + الدعم الفني",
    recipientsDetail: "رسالة تنبيهية فورية مع توثيق الأسباب الرسمية",
    status: "نشط",
  },
];

export const deliveryAttempts: DeliveryAttempt[] = [
  {
    key: "attempt-email-activation",
    channel: "email",
    title: "تفعيل حساب معرض الرواد",
    meta: "SES-Message-ID: 9812-adfe",
    recipient: "admin@alrowad-fur.sa",
    statusLabel: "تم التسليم DLR",
    timeAgo: "منذ 5 د",
  },
  {
    key: "attempt-sms-otp",
    channel: "sms",
    title: "رمز تسجيل دخول أحادي (OTP)",
    meta: "Route: Unifonic Direct",
    recipient: "+966 50 *** 4120",
    statusLabel: "تم التسليم OK 200",
    timeAgo: "منذ 5 د",
  },
  {
    key: "attempt-push-promotion",
    channel: "push",
    title: "طلب ترويج جديد معلق #PR-881",
    meta: "FCM Topic: commercial-ops",
    recipient: "commercial-ops",
    statusLabel: "تم التسليم",
    timeAgo: "منذ 11 د",
  },
];

export const templatePreview = {
  previewTitle: "معاينة مظهر البريد الإلكتروني الرسمي",
  previewTech: "HTML5 / Responsive",
  from: "noreply@baytfolio.com",
  brand: "BaytFolio Enterprise",
  logoLetter: "B",
  body: "أهلاً بكم شركة قصر الأثاث الحديث، بنجاح التحقق من بيانات السجل التجاري واعتماد انضمامكم كمعرض معتمد في منصة BaytFolio.",
  cta: "دخول إلى لوحة إدارة المعرض",
  smsRules:
    "قواعد الرسائل القصيرة (SMS) يتم التقييد بـ 70 حرفًا لكل رسالة باللغة العربية، أو 160 حرفًا باللاتينية مع إرفاق المعرف الرسمي المعتمد من هيئة الاتصالات تلقائيًا.",
  variablesLabel: "المتغيرات المتاحة:",
  variables: ["{showroom_name}", "{activation_link}"],
};
