import { TeamUsersTable } from "./team-users-table";
import { UsersPanelFilters } from "./users-panel-filters";
import { UsersPanelStats } from "./users-panel-stats";
import { BtnV2, SharedPagination } from "@/shared/components/common";
import { UserDialog } from "./user-dialog";

import { Download, UserPlus } from "lucide-react";

import { useQueryStates } from "nuqs";
import { usersAndPermissionsParams } from "../../utils/users-and-permissions-params";

import { teamUsersData } from "../../data/team-users.data";

export const UsersPanel = () => {
  const [{ page }, setParams] = useQueryStates(usersAndPermissionsParams);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-base font-bold text-primary">قائمة المستخدمين</h2>

          <p className="mt-1 text-xs text-text-secondary">
            إدارة الحسابات الإدارية وأدوارها وصلاحيات الوصول إلى بوابة النظام.
          </p>
        </div>

        <div className="max-md:flex-1 flex flex-wrap items-center max-md:justify-end gap-2">
          <BtnV2 type="button" variant="white">
            <Download className="size-4" />
            تصدير السجل
          </BtnV2>

          <UserDialog
            mode={"create"}
            dialogTrigger={
              <BtnV2 type="button">
                <UserPlus className="size-4" />
                إضافة مستخدم إداري
              </BtnV2>
            }
          />
        </div>
      </div>

      <UsersPanelStats />

      <UsersPanelFilters />

      <TeamUsersTable />

      <SharedPagination
        paginationLabel="مستخدم إداري"
        currentPage={page}
        totalItems={teamUsersData.length}
        pageSize={8}
        onPageChange={(nextPage) => setParams({ page: nextPage })}
        className="pt-0"
      />
    </div>
  );
};
