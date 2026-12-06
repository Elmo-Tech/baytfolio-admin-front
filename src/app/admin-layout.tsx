import { DashboardLayout } from "@/shared/components/layouts";
import { sidebarLinks } from "@/shared/constants/sidebar.constants";

export const AdminLayout = () => {
  return (
    <DashboardLayout
      sidebar={{
        brand: {
          title: "BaytFolio",
          badge: "ADMIN",
          subtitle: "بوابة الإدارة المركزية",
        },
        groups: sidebarLinks,
      }}
      header={{
        user: {
          name: "إبراهيم المهدي",
          role: "المسؤول الأعلى",
          initials: "كم",
        },
        showNotifications: true,
      }}
    />
  );
};
