import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/common";
import { Field, FieldError, FieldLabel } from "@/shared/components/ui";

import { Controller, type Control } from "react-hook-form";

import { addMemberRoleOptions } from "../../constants/team-and-permissions.constants";

import type { AddMemberValues } from "../../schemas/add-member.schema";

interface MemberRoleFieldProps {
  control: Control<AddMemberValues>;
}

export const MemberRoleField = ({ control }: MemberRoleFieldProps) => {
  return (
    <Controller
      control={control}
      name="role"
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={field.name}>
            الدور
            <span className="text-destructive">*</span>
          </FieldLabel>

          <Select value={field.value} onValueChange={field.onChange}>
            <SelectTrigger
              id={field.name}
              aria-invalid={fieldState.invalid}
              className="h-11 w-full bg-white"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {addMemberRoleOptions.map((option) => (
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
  );
};
