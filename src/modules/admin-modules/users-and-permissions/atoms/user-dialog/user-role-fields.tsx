import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/common";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/shared/components/ui";

import { Controller, type Control } from "react-hook-form";
import type { UserFormValues } from "../../schemas/user-form.schema";

import {
  teamUserRoleOptions,
  teamUserStatusOptions,
} from "../../constants/users-and-permissions.constants";

interface UserRoleFieldsProps {
  control: Control<UserFormValues>;
  mode: "create" | "update";
}

export const UserRoleFields = ({ control, mode }: UserRoleFieldsProps) => {
  return (
    <section className="grid gap-4 sm:grid-cols-2">
      <Controller
        control={control}
        name="role"
        render={({ field, fieldState }) => {
          const selectedRole = teamUserRoleOptions.find(
            (option) => option.value === field.value,
          );

          return (
            <Field data-invalid={fieldState.invalid} className="gap-1.5">
              <FieldLabel>
                {mode === "create" ? "الدور الوظيفي والصلاحيات" : "الدور"}
              </FieldLabel>

              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="اختر الدور" />
                </SelectTrigger>

                <SelectContent>
                  {teamUserRoleOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <FieldDescription className="text-[11px]">
                {selectedRole?.description}
              </FieldDescription>

              <FieldError errors={[fieldState.error]} />
            </Field>
          );
        }}
      />

      <Controller
        control={control}
        name="status"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="gap-1.5">
            <FieldLabel>حالة الحساب</FieldLabel>

            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="اختر الحالة" />
              </SelectTrigger>

              <SelectContent>
                {teamUserStatusOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <FieldError errors={[fieldState.error]} />
          </Field>
        )}
      />
    </section>
  );
};
