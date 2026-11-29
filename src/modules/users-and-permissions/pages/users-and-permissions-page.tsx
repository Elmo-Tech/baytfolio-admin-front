import { PagesHeading } from "@/shared/components/common";
import { UsersAndPermissionsTabs } from "../components/users-and-permissions-tabs";
import { UsersAndPermissionsContent } from "../components/users-and-permissions-content";

export const UsersAndPermissionsPage = () => {
  return (
    <div className="users-and-permissions-page">
      <PagesHeading
        title="المستخدمون والصلاحيات"
        description="إدارة الحسابات الإدارية وتحديد الأدوار والصلاحيات ومراقبة الوصول إلى بوابة النظام."
        badge="الوصول المؤسسي"
      />

      <UsersAndPermissionsTabs />

      <UsersAndPermissionsContent />
    </div>
  );
};
