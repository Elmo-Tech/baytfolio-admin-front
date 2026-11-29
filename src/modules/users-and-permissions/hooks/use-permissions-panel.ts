import { useState } from "react";

import { cloneDefaultRolePermissions } from "../constants/permissions-panel.constants";
import { rolesData } from "../data/permissions.data";
import type {
  PermissionsByRole,
  PermissionKey,
  TeamUserRole,
} from "../types/users-and-permissions.types";

export const usePermissionsPanel = () => {
  const [selectedRole, setSelectedRole] =
    useState<TeamUserRole>("commercial_admin");
  const [draftPermissions, setDraftPermissions] = useState<PermissionsByRole>(
    cloneDefaultRolePermissions,
  );
  const [savedPermissions, setSavedPermissions] = useState<PermissionsByRole>(
    cloneDefaultRolePermissions,
  );

  const selectedRoleData = rolesData.find((role) => role.role === selectedRole);

  if (!selectedRoleData) {
    throw new Error(`Missing role configuration for "${selectedRole}".`);
  }

  const updateDraftPermissions = (
    role: TeamUserRole,
    permissions: string[],
  ) => {
    setDraftPermissions((current) => ({ ...current, [role]: permissions }));
  };

  const saveRolePermissions = (
    role: TeamUserRole,
    permissions: PermissionKey[],
  ) => {
    setSavedPermissions((current) => ({ ...current, [role]: permissions }));
    setDraftPermissions((current) => ({ ...current, [role]: permissions }));
  };

  return {
    selectedRole,
    selectedRoleData,
    draftPermissions,
    savedPermissions,
    setSelectedRole,
    updateDraftPermissions,
    saveRolePermissions,
  };
};
