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
  note?: string;
  required?: boolean;
  optional?: boolean;
  numeric?: boolean;
  startAddon?: ReactNode;
  endAddon?: ReactNode;
}

export const TextField = <TFieldValues extends FieldValues>({
  control,
  name,
  label,
  helper,
  note,
  required = false,
  optional = false,
  numeric = false,
  startAddon,
  endAddon,
}: TextFieldProps<TFieldValues>) => {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <div className="flex items-center justify-between gap-3">
            <FieldLabel htmlFor={field.name}>
              {label}
              {required && <span className="text-destructive">*</span>}
              {optional && (
                <span className="text-xs font-normal text-text-secondary">
                  اختياري
                </span>
              )}
            </FieldLabel>
            {note && (
              <span className="text-[11px] text-text-secondary">{note}</span>
            )}
          </div>

          <InputGroup className="h-11 px-3">
            {startAddon && <InputGroupAddon>{startAddon}</InputGroupAddon>}
            <InputGroupInput
              {...field}
              id={field.name}
              type={numeric ? "number" : "text"}
              value={field.value ?? ""}
              aria-invalid={fieldState.invalid}
              className="h-full"
              onChange={(event) =>
                field.onChange(
                  numeric ? Number(event.target.value) : event.target.value,
                )
              }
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
