import { useQueryStates } from "nuqs";

import { teamRoles } from "../data/permissions.data";
import { teamAndPermissionsParams } from "../utils/team-and-permissions-params";

import type {
  RoleId,
  TeamDialog,
  TeamTab,
} from "../types/team-and-permissions.types";

export const useTeamAndPermissions = () => {
  const [params, setParams] = useQueryStates(teamAndPermissionsParams);

  const selectedRole =
    teamRoles.find((role) => role.id === params.role) ?? teamRoles[0];

  const onTabChange = (tab: TeamTab) => {
    void setParams({ tab });
  };

  const onOpenDialog = (dialog: TeamDialog) => {
    void setParams({ dialog });
  };

  const onCloseDialog = () => {
    void setParams({ dialog: null });
  };

  const onSelectRole = (selectedRoleId: RoleId) => {
    void setParams({ role: selectedRoleId });
  };

  return {
    params,
    selectedRole,
    onTabChange,
    onOpenDialog,
    onCloseDialog,
    onSelectRole,
  };
};
