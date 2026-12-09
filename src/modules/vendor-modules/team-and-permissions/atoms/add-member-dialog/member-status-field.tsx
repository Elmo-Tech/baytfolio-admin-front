import {
  Field,
  FieldError,
  FieldLabel,
  RadioGroup,
  RadioGroupItem,
} from "@/shared/components/ui";

import { Controller, type Control } from "react-hook-form";

import { memberStatusOptions } from "../../constants/team-and-permissions.constants";

import type { AddMemberValues } from "../../schemas/add-member.schema";

interface MemberStatusFieldProps {
  control: Control<AddMemberValues>;
}

export const MemberStatusField = ({ control }: MemberStatusFieldProps) => {
  return (
    <Controller
      control={control}
      name="status"
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel>
            الحالة
            <span className="text-destructive">*</span>
          </FieldLabel>

          <RadioGroup
            value={field.value}
            onValueChange={field.onChange}
            className="grid grid-cols-2 gap-3"
          >
            {memberStatusOptions.map((option) => (
              <label
                key={option.value}
                className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border bg-white px-3 py-3 text-sm transition-colors ${
                  field.value === option.value
                    ? "border-primary font-bold text-text-primary"
                    : "border-border font-medium text-text-secondary"
                }`}
              >
                <RadioGroupItem value={option.value} />
                {option.label}
              </label>
            ))}
          </RadioGroup>

          <FieldError errors={[fieldState.error]} />
        </Field>
      )}
    />
  );
};
