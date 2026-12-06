import type { RoleSummary } from "../types/users-and-permissions.types";

export const rolesData: RoleSummary[] = [
  {
    role: "super_admin",
    label: "Super Admin",
    description: "وصول كامل وغير محدود إلى كل وحدات المنصة.",
    members: 1,
    badgeClass: "bg-primary text-primary-foreground",
    iconClass: "bg-primary/10 text-primary",
  },
  {
    role: "commercial_admin",
    label: "Commercial Admin",
    description: "إدارة التصنيفات والمنتجات والمعارض والقوائم التجارية.",
    members: 1,
    badgeClass: "bg-accent text-white",
    iconClass: "bg-accent/15 text-accent",
  },
  {
    role: "operations",
    label: "Operations",
    description: "متابعة العمليات اليومية والجدولة والشؤون المالية.",
    members: 2,
    badgeClass: "bg-badge-info-bg text-badge-info-fg",
    iconClass: "bg-badge-info-bg text-badge-info-fg",
  },
  {
    role: "cms_admin",
    label: "CMS Admin",
    description: "تحرير الشروط والسياسات ومركز المساعدة ومحتوى الصفحات.",
    members: 2,
    badgeClass: "bg-status-pending-bg text-status-pending-fg",
    iconClass: "bg-status-pending-bg text-status-pending-fg",
  },
  {
    role: "moderator",
    label: "Moderator",
    description: "مراقبة أمنية على المحتوى والتقييمات والبلاغات.",
    members: 2,
    badgeClass: "bg-muted text-text-secondary",
    iconClass: "bg-muted text-text-secondary",
  },
];
