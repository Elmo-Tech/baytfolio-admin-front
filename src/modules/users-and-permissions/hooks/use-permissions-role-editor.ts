import { zodResolver } from "@hookform/resolvers/zod";
import { useId } from "react";
import { useForm, useWatch } from "react-hook-form";

import {
  allPermissionKeys,
  defaultRolePermissions,
} from "../constants/permissions-panel.constants";
import {
  permissionsFormSchema,
  type PermissionsFormInput,
  type PermissionsFormValues,
} from "../schemas/permissions-form.schema";
import type {
  PermissionKey,
  RoleSummary,
} from "../types/users-and-permissions.types";

interface UsePermissionsRoleEditorOptions {
  role: RoleSummary;
  permissions: string[];
  savedPermissions: string[];
  onDraftChange: (permissions: string[]) => void;
  onSave: (permissions: PermissionKey[]) => void;
}

export const usePermissionsRoleEditor = ({
  role,
  permissions,
  savedPermissions,
  onDraftChange,
  onSave,
}: UsePermissionsRoleEditorOptions) => {
  const formId = useId().replace(/:/g, "");
  const isSuperAdmin = role.role === "super_admin";

  const form = useForm<PermissionsFormInput, unknown, PermissionsFormValues>({
    resolver: zodResolver(permissionsFormSchema),
    defaultValues: { permissions },
  });

  const selectedPermissions =
    useWatch({ control: form.control, name: "permissions" }) ?? [];
  const selectedPermissionSet = new Set(selectedPermissions);

  const hasUnsavedChanges =
    selectedPermissions.length !== savedPermissions.length ||
    selectedPermissions.some((key) => !savedPermissions.includes(key));

  const editablePermissionKeys = allPermissionKeys.filter(
    (key) => !isSuperAdmin && key !== "admins.manage",
  );
  const editablePermissionSet = new Set<string>(editablePermissionKeys);
  const allEditablePermissionsSelected =
    editablePermissionKeys.length > 0 &&
    editablePermissionKeys.every((key) => selectedPermissionSet.has(key));

  const updatePermissions = (nextPermissions: string[]) => {
    form.setValue("permissions", nextPermissions, {
      shouldDirty: true,
      shouldValidate: true,
    });
    onDraftChange(nextPermissions);
  };

  const toggleAll = () => {
    const nextPermissions = allEditablePermissionsSelected
      ? selectedPermissions.filter(
          (permission) => !editablePermissionSet.has(permission),
        )
      : [...new Set([...selectedPermissions, ...editablePermissionKeys])];

    updatePermissions(nextPermissions);
  };

  const restoreDefaults = () => {
    updatePermissions([...defaultRolePermissions[role.role]]);
  };

  const discardChanges = () => {
    form.reset({ permissions: savedPermissions });
    onDraftChange(savedPermissions);
  };

  const submitPermissions = (values: PermissionsFormValues) => {
    onSave(values.permissions);
    form.reset({ permissions: values.permissions });
  };

  return {
    formId,
    isSuperAdmin,
    selectedPermissions,
    selectedPermissionSet,
    hasUnsavedChanges,
    allEditablePermissionsSelected,
    control: form.control,
    toggleAll,
    restoreDefaults,
    discardChanges,
    submitForm: form.handleSubmit(submitPermissions),
  };
};
