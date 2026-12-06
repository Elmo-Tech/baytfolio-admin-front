import { RoleEditorFooter } from "../../atoms/permissions-panel/role-editor-footer";
import { RoleEditorHeader } from "../../atoms/permissions-panel/role-editor-header";
import { PermissionGroupCard } from "./permission-group-card";

import { usePermissionsRoleEditor } from "../../hooks/use-permissions-role-editor";

import { permissionGroups } from "../../constants/permissions-panel.constants";

import type {
  PermissionKey,
  RoleSummary,
} from "../../types/users-and-permissions.types";

interface PermissionsRoleEditorProps {
  role: RoleSummary;
  permissions: string[];
  savedPermissions: string[];
  onDraftChange: (permissions: string[]) => void;
  onSave: (permissions: PermissionKey[]) => void;
}

export const PermissionsRoleEditor = (props: PermissionsRoleEditorProps) => {
  const {
    formId,
    isSuperAdmin,
    selectedPermissions,
    selectedPermissionSet,
    hasUnsavedChanges,
    allEditablePermissionsSelected,
    control,
    toggleAll,
    restoreDefaults,
    discardChanges,
    submitForm,
  } = usePermissionsRoleEditor(props);

  return (
    <form id={formId} className="space-y-4" onSubmit={submitForm}>
      <RoleEditorHeader
        role={props.role}
        isSuperAdmin={isSuperAdmin}
        selectedPermissionCount={selectedPermissions.length}
        allEditablePermissionsSelected={allEditablePermissionsSelected}
        onToggleAll={toggleAll}
        onRestoreDefaults={restoreDefaults}
      />

      <div className="space-y-3">
        {permissionGroups.map((group) => (
          <PermissionGroupCard
            key={group.key}
            group={group}
            control={control}
            enabledPermissions={selectedPermissionSet}
            onDraftChange={props.onDraftChange}
            disabled={isSuperAdmin}
          />
        ))}
      </div>

      <RoleEditorFooter
        formId={formId}
        hasUnsavedChanges={hasUnsavedChanges}
        isSuperAdmin={isSuperAdmin}
        onDiscardChanges={discardChanges}
      />
    </form>
  );
};
