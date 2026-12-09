import { Field, FieldError } from "@/shared/components/ui";
import { PermissionCheckboxGroup } from "./permission-checkbox-group";

import { Controller, type Control } from "react-hook-form";

import { createRolePermissionGroups } from "../../data/create-role-permissions.data";

import type { CreateRoleValues } from "../../schemas/create-role.schema";

interface PermissionsFieldProps {
  control: Control<CreateRoleValues>;
}

export const PermissionsField = ({ control }: PermissionsFieldProps) => {
  return (
    <Controller
      control={control}
      name="permissions"
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {createRolePermissionGroups.map((group) => (
              <PermissionCheckboxGroup
                key={group.id}
                group={group}
                selectedPermissionIds={field.value}
                onTogglePermission={(permissionId, checked) => {
                  field.onChange(
                    checked
                      ? [...field.value, permissionId]
                      : field.value.filter((id) => id !== permissionId),
                  );
                }}
              />
            ))}
          </div>
          <FieldError errors={[fieldState.error]} />
        </Field>
      )}
    />
  );
};
