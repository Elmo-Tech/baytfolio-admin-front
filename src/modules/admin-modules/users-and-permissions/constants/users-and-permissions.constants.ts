import type {
  TeamUserRole,
  TeamUserStatus,
} from "../types/users-and-permissions.types";

export const teamUserRoleOptions: Array<{
  value: TeamUserRole;
  label: string;
  description: string;
}> = [
  {
    value: "super_admin",
    label: "Super Admin",
    description: "وصول كامل وغير محدود إلى كل وحدات المنصة وإعداداتها.",
  },
  {
    value: "commercial_admin",
    label: "Commercial Admin",
    description: "إدارة التصنيفات والمنتجات والمعارض والقوائم التجارية.",
  },
  {
    value: "operations",
    label: "Operations",
    description: "متابعة العمليات اليومية والجدولة والشؤون المالية.",
  },
  {
    value: "cms_admin",
    label: "CMS Admin",
    description: "تحرير الشروط والسياسات ومركز المساعدة ومحتوى الصفحات.",
  },
  {
    value: "moderator",
    label: "Moderator",
    description: "مراقبة أمنية على المحتوى والتقييمات والبلاغات.",
  },
];

export const teamUserStatusOptions: Array<{
  value: TeamUserStatus;
  label: string;
}> = [
  { value: "active", label: "نشط" },
  { value: "suspended", label: "موقوف" },
];

export const teamUserRoleLabels: Record<TeamUserRole, string> = {
  super_admin: "Super Admin",
  commercial_admin: "Commercial Admin",
  operations: "Operations",
  cms_admin: "CMS Admin",
  moderator: "Moderator",
};

export const teamUserStatusLabels: Record<TeamUserStatus, string> = {
  active: "نشط",
  suspended: "موقوف",
};

export const teamUserStatusBadgeClasses: Record<TeamUserStatus, string> = {
  active: "bg-status-active-bg text-status-active-fg",
  suspended: "bg-status-suspended-bg text-status-suspended-fg",
};

export const teamUserRoleBadgeClasses: Record<TeamUserRole, string> = {
  super_admin: "bg-primary text-primary-foreground",
  commercial_admin: "bg-accent text-white",
  operations: "bg-badge-info-bg text-badge-info-fg",
  cms_admin: "bg-status-pending-bg text-status-pending-fg",
  moderator: "bg-muted text-text-secondary",
};
