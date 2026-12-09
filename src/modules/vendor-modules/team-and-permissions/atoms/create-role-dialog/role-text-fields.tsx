import { Textarea } from "@/shared/components/common";
import {
  Field,
  FieldError,
  FieldLabel,
  InputGroup,
  InputGroupInput,
} from "@/shared/components/ui";

import { Controller, type Control } from "react-hook-form";

import type { CreateRoleValues } from "../../schemas/create-role.schema";

interface RoleTextFieldsProps {
  control: Control<CreateRoleValues>;
}

export const RoleTextFields = ({ control }: RoleTextFieldsProps) => {
  return (
    <div className="space-y-4">
      <Controller
        control={control}
        name="name"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>
              اسم الدور
              <span className="text-destructive">*</span>
            </FieldLabel>
            <InputGroup className="h-11 bg-white px-3">
              <InputGroupInput
                {...field}
                id={field.name}
                placeholder="مثال: منسق المعرض"
                value={field.value ?? ""}
                aria-invalid={fieldState.invalid}
                className="h-full"
              />
            </InputGroup>
            <FieldError errors={[fieldState.error]} />
          </Field>
        )}
      />

      <Controller
        control={control}
        name="description"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>
              وصف الدور{" "}
              <span className="font-medium text-text-secondary">(اختياري)</span>
            </FieldLabel>
            <Textarea
              {...field}
              id={field.name}
              placeholder="اكتب وصفًا مختصرًا لمسؤوليات هذا الدور.."
              value={field.value ?? ""}
              aria-invalid={fieldState.invalid}
              className="min-h-24 bg-white"
            />
            <FieldError errors={[fieldState.error]} />
          </Field>
        )}
      />
    </div>
  );
};
