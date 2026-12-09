import { RoleDetails } from "./role-details";
import { RolesList } from "./roles-list";

import type { RoleId, TeamRole } from "../../types/team-and-permissions.types";

interface RolesTabContentProps {
  selectedRole: TeamRole;
  onSelectRole: (roleId: RoleId) => void;
  onCreateRole: () => void;
}

export const RolesTabContent = ({
  selectedRole,
  onSelectRole,
  onCreateRole,
}: RolesTabContentProps) => {
  return (
    <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[320px_1fr]">
      <RolesList
        selectedRoleId={selectedRole.id}
        onSelectRole={onSelectRole}
        onCreateRole={onCreateRole}
      />
      <RoleDetails role={selectedRole} />
    </div>
  );
};
