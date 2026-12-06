import { z } from "zod";

import { allPermissionKeys } from "../constants/permissions-panel.constants";
import type { PermissionKey } from "../types/users-and-permissions.types";

const permissionKeySchema = z
  .string()
  .refine(
    (value): value is PermissionKey =>
      allPermissionKeys.some((key) => key === value),
    "صلاحية غير معروفة.",
  );

export const permissionsFormSchema = z.object({
  permissions: z.array(permissionKeySchema),
});

export type PermissionsFormInput = z.input<typeof permissionsFormSchema>;
export type PermissionsFormValues = z.output<typeof permissionsFormSchema>;
