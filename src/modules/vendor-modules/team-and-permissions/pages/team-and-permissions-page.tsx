import { BtnV2, PagesHeading } from "@/shared/components/common";
import { Tabs, TabsContent } from "@/shared/components/ui";
import { TeamAndPermissionsTabBar } from "../components/team-and-permissions-tab-bar";
import { AddMemberDialog } from "../components/team/add-member-dialog";
import { TeamTabContent } from "../components/team/team-tab-content";
import { CreateRoleDialog } from "../components/roles/create-role-dialog";
import { RolesTabContent } from "../components/roles/roles-tab-content";

import { UserPlus } from "lucide-react";

import { useTeamAndPermissions } from "../hooks/use-team-and-permissions";

import type { TeamTab } from "../types/team-and-permissions.types";

export const TeamAndPermissionsPage = () => {
  const {
    params,
    selectedRole,
    onTabChange,
    onOpenDialog,
    onCloseDialog,
    onSelectRole,
  } = useTeamAndPermissions();

  const isRolesTab = params.tab === "roles";

  return (
    <div>
      <PagesHeading
        title="الفريق والصلاحيات"
        description={
          isRolesTab
            ? "إدارة أعضاء فريق المعرض وتحديد صلاحياتهم حسب أدوارهم التشغيلية المعتمدة."
            : "إدارة أعضاء فريق المعرض وتحديد صلاحياتهم حسب أدوارهم."
        }
        badge={isRolesTab ? "4 أدوار مسجلة" : undefined}
      >
        <BtnV2 type="button" onClick={() => onOpenDialog("add-member")}>
          <UserPlus />
          دعوة عضو
        </BtnV2>
      </PagesHeading>

      <Tabs
        value={params.tab}
        onValueChange={(value) => onTabChange(value as TeamTab)}
      >
        <TeamAndPermissionsTabBar activeTab={params.tab} />

        <TabsContent value="team" className="mt-4">
          <TeamTabContent />
        </TabsContent>

        <TabsContent value="roles" className="mt-4">
          <RolesTabContent
            selectedRole={selectedRole}
            onSelectRole={onSelectRole}
            onCreateRole={() => onOpenDialog("create-role")}
          />
        </TabsContent>
      </Tabs>

      <AddMemberDialog
        key={params.dialog === "add-member" ? "add-member-open" : "add-member"}
        open={params.dialog === "add-member"}
        onClose={onCloseDialog}
      />

      <CreateRoleDialog
        key={
          params.dialog === "create-role" ? "create-role-open" : "create-role"
        }
        open={params.dialog === "create-role"}
        onClose={onCloseDialog}
      />
    </div>
  );
};
