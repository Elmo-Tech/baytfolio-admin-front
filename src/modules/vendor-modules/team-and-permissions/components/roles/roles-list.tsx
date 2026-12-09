import { BtnV2 } from "@/shared/components/common";
import { RoleCard } from "../../atoms/roles/role-card";

import { Plus } from "lucide-react";

import { teamRoles } from "../../data/permissions.data";

import type { RoleId } from "../../types/team-and-permissions.types";

interface RolesListProps {
  selectedRoleId: RoleId;
  onSelectRole: (roleId: RoleId) => void;
  onCreateRole: () => void;
}

export const RolesList = ({
  selectedRoleId,
  onSelectRole,
  onCreateRole,
}: RolesListProps) => {
  return (
    <section className="h-fit rounded-2xl border border-border bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-text-primary">الأدوار</h2>
          <p className="mt-1 text-xs leading-5 text-text-secondary">
            الأدوار المعتمدة في لوحة المعرض
          </p>
        </div>
        <BtnV2 type="button" variant="white" size="sm" onClick={onCreateRole}>
          <Plus className="size-4" />
          إنشاء دور
        </BtnV2>
      </div>

      <div className="mt-4 space-y-3">
        {teamRoles.map((role) => (
          <RoleCard
            key={role.id}
            role={role}
            selected={role.id === selectedRoleId}
            onSelect={onSelectRole}
          />
        ))}
      </div>
    </section>
  );
};
