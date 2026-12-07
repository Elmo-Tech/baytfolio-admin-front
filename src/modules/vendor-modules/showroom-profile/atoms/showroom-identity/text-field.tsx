import type { ReactNode } from "react";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/shared/components/ui";

import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

interface TextFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label: string;
  helper?: string;
  type?: string;
  startAddon?: ReactNode;
}

export const TextField = <TFieldValues extends FieldValues>({
  control,
  name,
  label,
  helper,
  type = "text",
  startAddon,
}: TextFieldProps<TFieldValues>) => {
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

          <InputGroup className="h-11 px-3">
            {startAddon && <InputGroupAddon>{startAddon}</InputGroupAddon>}

            <InputGroupInput
              {...field}
              id={field.name}
              type={type}
              value={field.value ?? ""}
              aria-invalid={fieldState.invalid}
              className="h-full"
            />
          </InputGroup>

          {helper && <FieldDescription>{helper}</FieldDescription>}

          <FieldError errors={[fieldState.error]} />
        </Field>
      )}
    />
  );
};
