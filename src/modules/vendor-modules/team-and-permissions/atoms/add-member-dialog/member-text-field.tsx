import {
  Field,
  FieldError,
  FieldLabel,
  InputGroup,
  InputGroupInput,
} from "@/shared/components/ui";

import { Controller, type Control } from "react-hook-form";

import type { AddMemberValues } from "../../schemas/add-member.schema";

interface MemberTextFieldProps {
  control: Control<AddMemberValues>;
  name: "name" | "email";
  label: string;
  placeholder: string;
  type?: string;
}

export const MemberTextField = ({
  control,
  name,
  label,
  placeholder,
  type = "text",
}: MemberTextFieldProps) => {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={field.name}>
            {label}
            <span className="text-destructive">*</span>
          </FieldLabel>

          <InputGroup className="h-11 bg-white px-3">
            <InputGroupInput
              {...field}
              id={field.name}
              type={type}
              placeholder={placeholder}
              value={field.value ?? ""}
              aria-invalid={fieldState.invalid}
              className="h-full"
            />
          </InputGroup>

          <FieldError errors={[fieldState.error]} />
        </Field>
      )}
    />
  );
};
