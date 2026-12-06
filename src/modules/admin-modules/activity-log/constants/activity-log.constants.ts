import { type StatsStyles } from "../types/activity-log.types";

export const activityLogPageSize = 6;

export const allFilterValue = "all";

export const activityLogCopy = {
  pageTitle: "سجل العمليات والتدقيق",
  pageDescription:
    "تتبع ومراقبة كافة الإجراءات الإدارية، تعديلات الصلاحيات، عمليات الدخول، والتغييرات التفعيلية عبر المنظومة لضمان الشفافية والأمان السيبراني.",
  exportCsv: "تصدير السجل (CSV)",
  refresh: "تحديث فوري",
  searchPlaceholder: "بحث برقم المعاملة، المشرف، الكيان المستهدف، أو IP...",
  allModules: "كافة الموديلات والأقسام",
  allActions: "كافة أنواع الإجراءات",
  allAdmins: "كافة المشرفين",
  resetFilters: "إعادة ضبط الفلاتر",
  tableTitle: "سجل التدقيق الزمني المباشر",
  emptyState: "لا توجد سجلات مطابقة لمعايير البحث الحالية",
  diffPanelTitle: "فحص التغيير (Diff) Payload",
  statesComparison: "مقارنة الحالات (قبل / بعد):",
  previousState: "الحالة السابقة (Previous State)",
  newState: "الحالة الجديدة (New State)",
  justificationTitle: "المبرر التفصيلي والملاحظة الإدارية:",
  executor: "المنفذ",
  event: "الحدث",
  target: "الهدف",
  signature: "التوقيع التشفيري",
  dialogTitle: "تفاصيل المعاملة وفحص التغييرات الكاملة (Audit Diff Payload)",
  dialogSubtitleSuffix:
    "تم التوثيق في سجل غير قابل للتعديل (Append-Only Ledger)",
  copyJson: "نسخ JSON",
  printExport: "طباعة / تصدير",
  diffViewerTitle: "مستعرض الفروقات الكامل (Full JSON Diff Comparison)",
  metaAdmin: "المشرف المنفذ",
  metaIpSession: "عنوان IP والجلسة",
  metaTimestamp: "التوقيت الدقيق",
  metaTarget: "الكيان والموديول المستهدف",
  dialogDate: "28 فبراير 2025 (UTC+3)",
  copiedToast: "تم نسخ JSON بنجاح",
};

export const actionStyles: Record<string, string> = {
  "تعديل صلاحيات": "bg-status-pending-bg text-status-pending-fg",
  "اعتماد ترويج": "bg-status-active-bg text-status-active-fg",
  "تأهيل طلب": "bg-users-stat-success-bg text-users-stat-success-fg",
  "تفريغ كاش": "bg-badge-info-bg text-badge-info-fg",
  "حظر غرفة ثلاثية": "bg-status-suspended-bg text-status-suspended-fg",
  "تسجيل دخول ناجح": "bg-status-active-bg text-status-active-fg",
  "تحديث باقة": "bg-status-pending-bg text-status-pending-fg",
  "اعتماد طلب": "bg-status-active-bg text-status-active-fg",
  "تصدير تقرير": "bg-badge-info-bg text-badge-info-fg",
  "إعادة تعيين كلمة مرور": "bg-status-pending-bg text-status-pending-fg",
  "حذف محتوى": "bg-status-suspended-bg text-status-suspended-fg",
  "تعديل إعدادات": "bg-badge-info-bg text-badge-info-fg",
  "رفض طلب": "bg-status-suspended-bg text-status-suspended-fg",
  "تفعيل حساب": "bg-status-active-bg text-status-active-fg",
  "إيقاف حساب": "bg-status-deleted-bg text-status-deleted-fg",
};

export const statsStyles: StatsStyles = {
  total: {
    badgeClassName: "bg-users-stat-success-bg text-users-stat-success-fg",
    iconClassName: "bg-background text-text-secondary",
    progressClassName: "bg-primary",
  },
  critical: {
    badgeClassName: "bg-status-pending-bg text-status-pending-fg",
    iconClassName: "text-status-pending-fg",
    progressClassName: "bg-accent",
    footerEndClassName: "text-status-pending-fg",
  },
  admins: {
    iconClassName: "bg-badge-info-bg text-badge-info-fg",
    progressClassName: "bg-secondary",
  },
  denied: {
    badgeClassName: "bg-status-active-bg text-status-active-fg",
    iconClassName: "bg-status-active-bg text-status-active-fg",
    progressClassName: "bg-success",
    footerEndClassName: "text-status-active-fg",
  },
};

export const defaultActionStyle = "bg-muted text-text-secondary";
