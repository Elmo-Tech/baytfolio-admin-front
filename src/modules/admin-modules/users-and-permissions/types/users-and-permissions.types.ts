import type { LucideIcon } from "lucide-react";

export type UsersAndPermissionsTab = "users" | "permissions";

export type TeamUserRole =
  "super_admin" | "commercial_admin" | "operations" | "cms_admin" | "moderator";

export type TeamUserStatus = "active" | "suspended";

export type PermissionKey =
  | "join_requests.view"
  | "join_requests.manage"
  | "showrooms.view"
  | "showrooms.edit"
  | "showrooms.contracts"
  | "showrooms.suspend"
  | "app_users.view"
  | "app_users.manage"
  | "catalog.view"
  | "catalog.manage"
  | "reviews.view"
  | "reviews.moderate"
  | "promotions.view"
  | "promotions.approve"
  | "promotions.pricing"
  | "cms.view"
  | "cms.edit"
  | "analytics.view"
  | "admins.view"
  | "admins.manage"
  | "settings.view"
  | "settings.manage"
  | "audit_log.view";

export type TeamUserPermissionKey =
  | "catalog.manage"
  | "showrooms.manage"
  | "operations.manage"
  | "users.manage"
  | "cms.edit"
  | "moderation.monitor"
  | "reports.view";

export interface PermissionDefinition {
  key: PermissionKey;
  label: string;
  description: string;
  superAdminOnly?: boolean;
}

export interface PermissionGroupDefinition {
  key: string;
  title: string;
  icon: LucideIcon;
  permissions: PermissionDefinition[];
}

export interface TeamUser {
  id: string;
  name: string;
  email: string;
  role: TeamUserRole;
  status: TeamUserStatus;
  permissions: TeamUserPermissionKey[];
  createdAt: string;
  lastLogin: string;
  avatarInitial: string;
}

export interface RoleSummary {
  role: TeamUserRole;
  label: string;
  description: string;
  members: number;
  badgeClass: string;
  iconClass: string;
}

export type UserFormMode = "create" | "update";

export type PermissionsByRole = Record<TeamUserRole, string[]>;
