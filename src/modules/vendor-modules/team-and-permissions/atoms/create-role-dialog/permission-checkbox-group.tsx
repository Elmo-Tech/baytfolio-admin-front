import { Checkbox } from "@/shared/components/ui";

import { permissionGroupIcons } from "../../constants/team-and-permissions.constants";

import type { PermissionGroup } from "../../types/team-and-permissions.types";

interface PermissionCheckboxGroupProps {
  group: PermissionGroup;
  selectedPermissionIds: string[];
  onTogglePermission: (permissionId: string, checked: boolean) => void;
}

export const PermissionCheckboxGroup = ({
  group,
  selectedPermissionIds,
  onTogglePermission,
}: PermissionCheckboxGroupProps) => {
  const Icon = permissionGroupIcons[group.id];

  return (
    <div className="rounded-xl border border-border bg-white p-4">
      <h4 className="flex items-center gap-2 border-b border-border pb-3 text-sm font-bold text-text-primary">
        {Icon && <Icon className="size-4 text-text-secondary" />}
        {group.title}
      </h4>

      <ul className="mt-3 space-y-3">
        {group.items.map((item) => (
          <li
            key={item.id}
            className="flex items-center justify-between gap-3 text-[13px] font-medium text-text-primary"
          >
            <label htmlFor={`permission-${item.id}`} className="cursor-pointer">
              {item.label}
            </label>
            <Checkbox
              id={`permission-${item.id}`}
              checked={selectedPermissionIds.includes(item.id)}
              onCheckedChange={(checked) =>
                onTogglePermission(item.id, checked === true)
              }
              aria-label={item.label}
              className="size-5 shrink-0"
            />
          </li>
        ))}
      </ul>
    </div>
  );
};
