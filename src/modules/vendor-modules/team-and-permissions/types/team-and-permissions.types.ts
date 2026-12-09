export interface SelectOption {
  value: string;
  label: string;
}

export type TeamTab = "team" | "roles";

export type TeamDialog = "add-member" | "create-role";

export type RoleId = "owner" | "manager" | "content-editor" | "reviews-manager";

export type MemberStatus = "active" | "pending" | "disabled";

export interface TeamMember {
  id: number;
  name: string;
  initials: string;
  email: string;
  roleId: RoleId;
  status: MemberStatus;
  addedDate: string;
  isCurrentUser?: boolean;
}

export interface PermissionItem {
  id: string;
  label: string;
}

export interface PermissionGroup {
  id: string;
  title: string;
  items: PermissionItem[];
}

export interface TeamRole {
  id: RoleId;
  name: string;
  membersCount: number;
  description: string;
  grantedPermissionIds: string[];
}
