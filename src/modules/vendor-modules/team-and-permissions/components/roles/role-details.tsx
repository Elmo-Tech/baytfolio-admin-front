import { PermissionGroupCard } from "../../atoms/roles/permission-group-card";

import { Ban, CheckCircle2 } from "lucide-react";

import { permissionGroups } from "../../data/permissions.data";

import type { TeamRole } from "../../types/team-and-permissions.types";

interface RoleDetailsProps {
  role: TeamRole;
}

export const RoleDetails = ({ role }: RoleDetailsProps) => {
  return (
    <section className="rounded-2xl border border-border bg-white p-5">
      <h2 className="text-lg font-bold text-text-primary">{role.name}</h2>
      <p className="mt-2 text-sm leading-6 text-text-secondary">
        {role.description}
      </p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <h3 className="flex items-center gap-2 text-sm font-bold text-text-primary">
          <span className="size-2 rounded-full bg-text-primary" />
          الصلاحيات الممنوحة
        </h3>
        <div className="flex items-center gap-4 text-xs font-medium">
          <span className="flex items-center gap-1.5 text-success">
            <CheckCircle2 className="size-4" />
            ممنوح
          </span>
          <span className="flex items-center gap-1.5 text-text-secondary">
            <Ban className="size-4" />
            غير مصرّح
          </span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        {permissionGroups.map((group) => (
          <PermissionGroupCard
            key={group.id}
            group={group}
            grantedPermissionIds={role.grantedPermissionIds}
          />
        ))}
      </div>
    </section>
  );
};
