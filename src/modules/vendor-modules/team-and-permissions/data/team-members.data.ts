import type { TeamMember } from "../types/team-and-permissions.types";

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "أحمد خالد",
    initials: "أخ",
    email: "owner@example.com",
    roleId: "owner",
    status: "active",
    addedDate: "12 سبتمبر 2026",
    isCurrentUser: true,
  },
  {
    id: 2,
    name: "سارة محمود",
    initials: "سم",
    email: "manager@example.com",
    roleId: "manager",
    status: "active",
    addedDate: "15 سبتمبر 2026",
  },
  {
    id: 3,
    name: "محمد علي",
    initials: "مع",
    email: "editor@example.com",
    roleId: "content-editor",
    status: "pending",
    addedDate: "18 أكتوبر 2026",
  },
  {
    id: 4,
    name: "ندى حسن",
    initials: "نح",
    email: "content@example.com",
    roleId: "content-editor",
    status: "disabled",
    addedDate: "20 سبتمبر 2026",
  },
];
