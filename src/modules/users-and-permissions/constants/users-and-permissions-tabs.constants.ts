import { ShieldCheck, UsersRound, type LucideIcon } from "lucide-react";

import type { UsersAndPermissionsTab } from "../types/users-and-permissions.types";

export const usersAndPermissionsTabValues: UsersAndPermissionsTab[] = [
  "users",
  "permissions",
];

interface UsersAndPermissionsTabItem {
  value: UsersAndPermissionsTab;
  label: string;
  count: number;
  icon: LucideIcon;
}

export const usersAndPermissionsTabs: UsersAndPermissionsTabItem[] = [
  {
    value: "users",
    label: "المستخدمون",
    count: 8,
    icon: UsersRound,
  },
  {
    value: "permissions",
    label: "الصلاحيات والأدوار",
    count: 5,
    icon: ShieldCheck,
  },
];
