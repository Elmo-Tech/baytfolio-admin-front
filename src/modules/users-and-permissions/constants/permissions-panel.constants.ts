import {
  BarChart3,
  ClipboardList,
  FileText,
  History,
  Megaphone,
  Settings,
  Shield,
  Star,
  Store,
  Tags,
  Users,
} from "lucide-react";

import type {
  PermissionGroupDefinition,
  PermissionKey,
  TeamUserRole,
} from "../types/users-and-permissions.types";

export const permissionGroups: PermissionGroupDefinition[] = [
  {
    key: "join-requests",
    title: "طلبات انضمام المعارض",
    icon: ClipboardList,
    permissions: [
      {
        key: "join_requests.view",
        label: "عرض الطلبات",
        description: "قراءة واستعراض طلبات الانضمام الواردة من المعارض.",
      },
      {
        key: "join_requests.manage",
        label: "إدارة حالة الطلب",
        description: "مراجعة الطلبات واعتمادها أو رفضها أو إغلاقها.",
      },
    ],
  },
  {
    key: "showrooms",
    title: "المعارض والمصانع",
    icon: Store,
    permissions: [
      {
        key: "showrooms.view",
        label: "عرض المعارض والمصانع",
        description: "استعراض القائمة والسجلات وتفاصيل الشركات.",
      },
      {
        key: "showrooms.edit",
        label: "تعديل بيانات المعرض",
        description: "تحديث بيانات السجل التجاري والمالك وطرق التواصل.",
      },
      {
        key: "showrooms.contracts",
        label: "إدارة العقود والتوثيق",
        description: "إنشاء وتجديد العقود ومتابعة التوثيق القانوني.",
      },
      {
        key: "showrooms.suspend",
        label: "إيقاف أو إعادة تفعيل المعرض",
        description: "تجميد الحساب التجاري مؤقتاً أو إعادته للتطبيق.",
      },
    ],
  },
  {
    key: "app-users",
    title: "مستخدمو التطبيق",
    icon: Users,
    permissions: [
      {
        key: "app_users.view",
        label: "عرض المستخدمين",
        description: "استعراض حسابات عملاء التطبيق المسجلة.",
      },
      {
        key: "app_users.manage",
        label: "حظر أو إلغاء حظر المستخدم",
        description: "تقييد دخول العميل أو رفع الحظر عن حسابه.",
      },
    ],
  },
  {
    key: "catalog",
    title: "التصنيفات والنتاجات",
    icon: Tags,
    permissions: [
      {
        key: "catalog.view",
        label: "عرض التصنيفات والنتاجات",
        description: "استعراض شجرة التصنيفات والوسوم المعتمدة.",
      },
      {
        key: "catalog.manage",
        label: "إدارة التصنيفات والنتاجات",
        description: "إضافة التصنيفات والوسوم وتعديلها أو حذفها.",
      },
    ],
  },
  {
    key: "reviews",
    title: "التقييمات",
    icon: Star,
    permissions: [
      {
        key: "reviews.view",
        label: "عرض التقييمات",
        description: "الاطلاع على تقييمات العملاء وآرائهم حول المعارض.",
      },
      {
        key: "reviews.moderate",
        label: "نشر أو رفض أو إخفاء التقييمات",
        description: "اتخاذ إجراء على المراجعات والتحكم في ظهورها.",
      },
    ],
  },
  {
    key: "promotions",
    title: "الترويجات والحملات",
    icon: Megaphone,
    permissions: [
      {
        key: "promotions.view",
        label: "عرض الترويجات",
        description: "استعراض طلبات الرعاية والباقات الترويجية.",
      },
      {
        key: "promotions.approve",
        label: "اعتماد أو رفض الطلبات",
        description: "فحص طلبات الترويج والموافقة عليها أو رفضها.",
      },
      {
        key: "promotions.pricing",
        label: "إدارة أسعار الترويج",
        description: "تحديث أسعار الباقات ومساحات الظهور.",
      },
    ],
  },
  {
    key: "cms",
    title: "إدارة محتوى CMS",
    icon: FileText,
    permissions: [
      {
        key: "cms.view",
        label: "عرض محتوى CMS",
        description: "الاطلاع على صفحات الشروط والسياسات ومحتوى المساعدة.",
      },
      {
        key: "cms.edit",
        label: "تعديل المحتوى",
        description: "تحرير الشروط والسياسات والأسئلة الشائعة والصفحات.",
      },
    ],
  },
  {
    key: "analytics",
    title: "التحليلات والتقارير",
    icon: BarChart3,
    permissions: [
      {
        key: "analytics.view",
        label: "عرض التقارير والمؤشرات الدورية",
        description: "استخراج تقارير الأداء وتحليلات الزيارات.",
      },
    ],
  },
  {
    key: "admins",
    title: "المستخدمون والصلاحيات",
    icon: Shield,
    permissions: [
      {
        key: "admins.view",
        label: "عرض المستخدمين الإداريين",
        description: "الاطلاع على قائمة الإداريين وحالات دخولهم.",
      },
      {
        key: "admins.manage",
        label: "إدارة المستخدمين والصلاحيات",
        description: "صلاحية مقصورة حصرياً على Super Admin.",
        superAdminOnly: true,
      },
    ],
  },
  {
    key: "settings",
    title: "الإعدادات العامة",
    icon: Settings,
    permissions: [
      {
        key: "settings.view",
        label: "عرض الإعدادات",
        description: "الاطلاع على متغيرات المنصة ومحددات النظام.",
      },
      {
        key: "settings.manage",
        label: "إدارة الإعدادات التشغيلية",
        description: "تحديث خيارات النظام والتنبيهات التشغيلية.",
      },
    ],
  },
  {
    key: "audit-log",
    title: "سجل العمليات",
    icon: History,
    permissions: [
      {
        key: "audit_log.view",
        label: "عرض سجل العمليات والتدقيق",
        description: "مراجعة الأحداث وتدقيق الحركات المنفذة بواسطة الفريق.",
      },
    ],
  },
];

export const allPermissionKeys = permissionGroups.flatMap((group) =>
  group.permissions.map((permission) => permission.key),
);

export const defaultRolePermissions: Record<TeamUserRole, PermissionKey[]> = {
  super_admin: allPermissionKeys,
  commercial_admin: [
    "join_requests.view",
    "join_requests.manage",
    "showrooms.view",
    "showrooms.edit",
    "showrooms.contracts",
    "app_users.view",
    "catalog.view",
    "catalog.manage",
    "reviews.view",
    "promotions.view",
    "promotions.approve",
    "promotions.pricing",
    "cms.view",
    "analytics.view",
    "admins.view",
    "audit_log.view",
  ],
  operations: [
    "join_requests.view",
    "join_requests.manage",
    "showrooms.view",
    "showrooms.contracts",
    "app_users.view",
    "promotions.view",
    "analytics.view",
    "admins.view",
    "audit_log.view",
  ],
  cms_admin: ["cms.view", "cms.edit", "analytics.view", "audit_log.view"],
  moderator: [
    "app_users.view",
    "reviews.view",
    "reviews.moderate",
    "audit_log.view",
  ],
};

export const cloneDefaultRolePermissions = (): Record<
  TeamUserRole,
  PermissionKey[]
> => ({
  super_admin: [...defaultRolePermissions.super_admin],
  commercial_admin: [...defaultRolePermissions.commercial_admin],
  operations: [...defaultRolePermissions.operations],
  cms_admin: [...defaultRolePermissions.cms_admin],
  moderator: [...defaultRolePermissions.moderator],
});
