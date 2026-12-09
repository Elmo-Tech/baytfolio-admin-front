import {
  Archive,
  BarChart3,
  DoorOpen,
  FileText,
  Megaphone,
  ShieldCheck,
  Star,
  Store,
  Users,
  type LucideIcon,
} from "lucide-react";

import type {
  MemberStatus,
  RoleId,
  SelectOption,
} from "../types/team-and-permissions.types";

export const teamTabs = [
  { value: "team", label: "الفريق", icon: Users },
  { value: "roles", label: "الأدوار والصلاحيات", icon: ShieldCheck },
] as const;

export const memberFilterOptions = {
  role: [
    { value: "all", label: "كل الأدوار" },
    { value: "owner", label: "المالك" },
    { value: "manager", label: "المدير" },
    { value: "content-editor", label: "محرر المحتوى" },
    { value: "reviews-manager", label: "مسؤول التقييمات" },
  ] satisfies SelectOption[],
  status: [
    { value: "all", label: "كل الحالات" },
    { value: "active", label: "نشط" },
    { value: "pending", label: "دعوة معلقة" },
    { value: "disabled", label: "معطّل" },
  ] satisfies SelectOption[],
};

export const roleLabels: Record<RoleId, string> = {
  owner: "المالك",
  manager: "المدير",
  "content-editor": "محرر المحتوى",
  "reviews-manager": "مسؤول التقييمات",
};

export const memberAvatarClassName: Record<RoleId, string> = {
  owner: "bg-brand-navy text-primary-foreground",
  manager: "bg-brand-navy text-primary-foreground",
  "content-editor": "bg-muted text-text-secondary",
  "reviews-manager": "bg-muted text-text-secondary",
};

export const memberStatusPresentation: Record<
  MemberStatus,
  { label: string; className: string; dotClassName: string }
> = {
  active: {
    label: "نشط",
    className: "bg-success/10 text-success",
    dotClassName: "bg-success",
  },
  pending: {
    label: "دعوة معلقة",
    className: "bg-badge-warning-bg text-badge-warning-fg",
    dotClassName: "bg-badge-warning-fg",
  },
  disabled: {
    label: "معطّل",
    className: "bg-muted text-text-secondary",
    dotClassName: "bg-text-secondary",
  },
};

export const addMemberRoleOptions: SelectOption[] = [
  { value: "owner", label: "المالك (Owner)" },
  { value: "manager", label: "المدير (Manager)" },
  { value: "content-editor", label: "محرر المحتوى (Content Editor)" },
  { value: "reviews-manager", label: "مسؤول التقييمات (Reviews Manager)" },
];

export const memberStatusOptions = [
  { value: "active", label: "نشط" },
  { value: "inactive", label: "غير نشط" },
] as const;

export const permissionGroupIcons: Record<string, LucideIcon> = {
  showroom: Store,
  rooms: DoorOpen,
  packages: Archive,
  reviews: Star,
  promotions: Megaphone,
  analytics: BarChart3,
  team: Users,
  contract: FileText,
};
