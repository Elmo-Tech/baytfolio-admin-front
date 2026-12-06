import { DashboardLayout } from "@/shared/components/layouts";
import { vendorSidebarLinks } from "@/shared/constants/vendor-sidebar.constants";

export const VendorLayout = () => {
  return (
    <DashboardLayout
      sidebar={{
        brand: {
          title: "بيت فوليو",
          badge: "بوابة الشركاء",
          subtitle: "BAYTFOLIO PARTNER PORTAL",
        },
        groups: vendorSidebarLinks,
        footer: { label: "بيئة التشغيل المباشرة", status: "مستقر" },
      }}
      header={{
        user: { name: "أحمد الخالد", role: "المالك / Owner", initials: "أخ" },
        showroom: { name: "أثاث تراك", statusLabel: "معرض نشط" },
      }}
    />
  );
};
