import type { ReactNode } from "react";

import {
  Field,
  FieldError,
  FieldLabel,
  FieldDescription,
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

interface SettingsTextFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label: string;
  helper?: string;
  type?: string;
  startAddon?: ReactNode;
  endAddon?: ReactNode;
  readOnly?: boolean;
}

export const SettingsTextField = <TFieldValues extends FieldValues>({
  control,
  name,
  label,
  helper,
  type = "text",
  startAddon,
  endAddon,
  readOnly = false,
}: SettingsTextFieldProps<TFieldValues>) => {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={field.name}>{label}</FieldLabel>

          <InputGroup className="h-11 px-3">
            {startAddon && <InputGroupAddon>{startAddon}</InputGroupAddon>}

            <InputGroupInput
              {...field}
              id={field.name}
              type={type}
              readOnly={readOnly}
              value={field.value ?? ""}
              aria-invalid={fieldState.invalid}
              className="h-full"
            />

            {endAddon && (
              <InputGroupAddon align="inline-end">{endAddon}</InputGroupAddon>
            )}
          </InputGroup>

          {helper && <FieldDescription>{helper}</FieldDescription>}

          <FieldError errors={[fieldState.error]} />
        </Field>
      )}
    />
  );
};
