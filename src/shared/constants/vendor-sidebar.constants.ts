import {
  Armchair,
  ChartNoAxesCombined,
  FileText,
  Grid2X2,
  Megaphone,
  Package,
  Star,
  Store,
  Users,
} from "lucide-react";

import type { SidebarLinks } from "../types/sidebar-links.types";

export const vendorSidebarLinks: SidebarLinks[] = [
  {
    title: "الرئيسية",
    items: [{ label: "نظرة عامة", to: "/vendor/dashboard", icon: Grid2X2 }],
  },
  {
    title: "المحتوى",
    items: [
      { label: "ملف المعرض", to: "/vendor/showroom-profile", icon: Store },
      { label: "الغرف", to: "/vendor/rooms", icon: Armchair },
      { label: "باقات التجهيز", to: "/vendor/packages", icon: Package },
    ],
  },
  {
    title: "التفاعل والنمو",
    items: [
      { label: "التقييمات", to: "/vendor/reviews", icon: Star },
      { label: "الترويج", to: "/vendor/promotions", icon: Megaphone },
      {
        label: "التحليلات",
        to: "/vendor/analytics",
        icon: ChartNoAxesCombined,
      },
    ],
  },
  {
    title: "الإدارة",
    items: [
      {
        label: "الفريق والصلاحيات",
        to: "/vendor/team-and-permissions",
        icon: Users,
      },
      {
        label: "العقد والاستخدام",
        to: "/vendor/contract-and-usage",
        icon: FileText,
      },
    ],
  },
];
