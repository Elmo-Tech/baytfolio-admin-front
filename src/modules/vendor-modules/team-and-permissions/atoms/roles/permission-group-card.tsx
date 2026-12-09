import { Ban, CheckCircle2 } from "lucide-react";

import { permissionGroupIcons } from "../../constants/team-and-permissions.constants";

import type { PermissionGroup } from "../../types/team-and-permissions.types";

interface PermissionGroupCardProps {
  group: PermissionGroup;
  grantedPermissionIds: string[];
}

export const PermissionGroupCard = ({
  group,
  grantedPermissionIds,
}: PermissionGroupCardProps) => {
  const Icon = permissionGroupIcons[group.id];

  return (
    <div className="rounded-xl border border-border bg-white p-4">
      <h4 className="flex items-center gap-2 text-sm font-bold text-text-primary">
        {Icon && <Icon className="size-4 text-text-secondary" />}
        {group.title}
      </h4>

      <ul className="mt-3 space-y-2.5">
        {group.items.map((item) => {
          const granted = grantedPermissionIds.includes(item.id);

          return (
            <li
              key={item.id}
              className={`flex items-center gap-2 text-[13px] ${
                granted
                  ? "font-medium text-text-primary"
                  : "text-text-secondary/70"
              }`}
            >
              {granted ? (
                <CheckCircle2 className="size-4 shrink-0 text-success" />
              ) : (
                <Ban className="size-4 shrink-0 text-text-secondary/60" />
              )}
              {item.label}
            </li>
          );
        })}
      </ul>
    </div>
  );
};
