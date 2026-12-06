import { usePermissionsPanel } from "../../hooks/use-permissions-panel";
import { PermissionsAside } from "./permissions-aside";
import { PermissionsRoleEditor } from "./permissions-role-editor";

export const PermissionsPanel = () => {
  const {
    selectedRole,
    selectedRoleData,
    draftPermissions,
    savedPermissions,
    setSelectedRole,
    updateDraftPermissions,
    saveRolePermissions,
  } = usePermissionsPanel();

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
      <div className="md:col-span-4 ">
        <PermissionsAside
          selectedRole={selectedRole}
          draftPermissions={draftPermissions}
          onRoleSelect={setSelectedRole}
        />
      </div>

      <main className="md:col-span-8 min-w-0">
        <PermissionsRoleEditor
          key={selectedRole}
          role={selectedRoleData}
          permissions={draftPermissions[selectedRole]}
          savedPermissions={savedPermissions[selectedRole]}
          onDraftChange={(permissions) =>
            updateDraftPermissions(selectedRole, permissions)
          }
          onSave={(permissions) =>
            saveRolePermissions(selectedRole, permissions)
          }
        />
      </main>
    </div>
  );
};
