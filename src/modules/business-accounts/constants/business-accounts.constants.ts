import { BedDouble, CloudUpload, Package, Users } from "lucide-react";

import type {
  LimitToneStyle,
  UsageLimitKey,
  UsageLimitTone,
} from "../types/business-accounts.types";

export const businessAccountsCopy = {
  verifiedStatus: "موثق",
  activeStatus: "نشط",
  remainingLabel: "المتبقي",
  vendorPreviewTitle: "معاينة العرض للتاجر",
  vendorPreviewTitleEn: "Vendor Dashboard View",
  previewOnly: "للعرض فقط",
  previewNote: "هذا هو الشكل النهائي لعرض الحدود للمالك داخل لوحة تحكم التاجر.",
  previewPrivacyNote:
    "المعلومات المالية والملاحظات الإدارية محجوبة تماماً عن واجهة التاجر.",
  currentPlanLabel: "باقة الاشتراك الحالية",
  validUntil: "ساري حتى",
  consumptionTemplate: "استهلكت {percentage}% من السعة",
} as const;

export const limitIcons: Record<UsageLimitKey, typeof CloudUpload> = {
  storage: CloudUpload,
  team: Users,
  packages: Package,
  rooms: BedDouble,
};

export const limitToneByKey: Record<UsageLimitKey, UsageLimitTone> = {
  storage: "amber",
  team: "navy",
  packages: "blue",
  rooms: "green",
};

export const limitToneStyles: Record<UsageLimitTone, LimitToneStyle> = {
  amber: {
    bar: "bg-users-stat-warning-fg",
    icon: "bg-users-stat-warning-bg text-users-stat-warning-fg",
  },
  navy: {
    bar: "bg-primary",
    icon: "bg-primary/10 text-primary",
  },
  blue: {
    bar: "bg-info",
    icon: "bg-badge-info-bg text-info",
  },
  green: {
    bar: "bg-success",
    icon: "bg-status-active-bg text-success",
  },
};

export const businessAccountClassNames = {
  page: "bg-background",
  planBadge: "bg-badge-warning-bg text-primary",
  verifiedBadge: "bg-info/10 text-info",
  activeBadge: "bg-status-active-bg text-success",
  percentBadge: "bg-surface-admin text-users-text-muted",
  previewBadge: "bg-surface-admin text-users-text-muted",
  track: "bg-border-divider",
} as const;
