import { Checkbox } from "@/shared/components/ui";

import { LockKeyhole } from "lucide-react";

import { Controller, type Control } from "react-hook-form";
import type {
  PermissionsFormInput,
  PermissionsFormValues,
} from "../../schemas/permissions-form.schema";

import type { PermissionGroupDefinition } from "../../types/users-and-permissions.types";

interface PermissionGroupCardProps {
  group: PermissionGroupDefinition;
  control: Control<PermissionsFormInput, unknown, PermissionsFormValues>;
  enabledPermissions: ReadonlySet<string>;
  onDraftChange: (permissions: string[]) => void;
  disabled?: boolean;
}

export const PermissionGroupCard = ({
  group,
  control,
  enabledPermissions,
  onDraftChange,
  disabled = false,
}: PermissionGroupCardProps) => {
  const Icon = group.icon;
  const enabledCount = group.permissions.filter((permission) =>
    enabledPermissions.has(permission.key),
  ).length;

  return (
    <section className="rounded-xl border border-border bg-white p-3">
      <header className="flex items-center justify-between gap-3 border-b border-border/60 pb-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
          <h3 className="truncate text-xs font-bold text-primary">
            {group.title}
          </h3>
        </div>

        <span className="shrink-0 text-[10px] font-medium text-text-secondary">
          {enabledCount}/{group.permissions.length} مفعلة
        </span>
      </header>

      <div
        className={`mt-2 grid gap-2 ${
          group.permissions.length > 1 ? "sm:grid-cols-2" : "grid-cols-1"
        }`}
      >
        {group.permissions.map((permission) => {
          const isDisabled = disabled || permission.superAdminOnly === true;

          return (
            <Controller
              key={permission.key}
              control={control}
              name="permissions"
              render={({ field }) => {
                const checked = field.value.includes(permission.key);

                const handleCheckedChange = (nextChecked: boolean) => {
                  const nextPermissions = nextChecked
                    ? [...new Set([...field.value, permission.key])]
                    : field.value.filter((key) => key !== permission.key);

                  field.onChange(nextPermissions);
                  onDraftChange(nextPermissions);
                };

                return (
                  <label
                    className={`flex min-w-0 items-start gap-2 rounded-md border p-2.5 transition-colors ${
                      checked
                        ? "border-primary/20 bg-primary/3"
                        : "border-border bg-white"
                    } ${
                      isDisabled
                        ? "cursor-not-allowed opacity-60"
                        : "cursor-pointer hover:border-accent/40"
                    }`}
                  >
                    <Checkbox
                      checked={checked}
                      disabled={isDisabled}
                      onCheckedChange={handleCheckedChange}
                      aria-label={permission.label}
                      className="mt-0.5"
                    />

                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1 text-[11px] font-semibold leading-5 text-primary">
                        {permission.label}
                        {permission.superAdminOnly && (
                          <LockKeyhole
                            className="size-3 shrink-0 text-text-secondary"
                            aria-label="محمي"
                          />
                        )}
                      </span>

                      <span className="mt-0.5 block text-[10px] leading-4 text-text-secondary">
                        {permission.description}
                      </span>
                    </span>
                  </label>
                );
              }}
            />
          );
        })}
      </div>
    </section>
  );
};
