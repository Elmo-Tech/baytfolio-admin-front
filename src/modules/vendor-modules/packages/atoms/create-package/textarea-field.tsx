import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/shared/components/ui";
import { Textarea } from "@/shared/components/common";

import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

interface TextareaFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label: string;
  helper?: string;
  maxLength?: number;
  counterLabel?: string;
}

export const TextareaField = <TFieldValues extends FieldValues>({
  control,
  name,
  label,
  helper,
  maxLength,
  counterLabel,
}: TextareaFieldProps<TFieldValues>) => {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <div className="flex items-center justify-between gap-3">
            <FieldLabel htmlFor={field.name}>
              {label}
              <span className="text-destructive">*</span>
            </FieldLabel>
            {counterLabel && (
              <span className="text-[11px] text-text-secondary">
                {counterLabel}
              </span>
            )}
          </div>

          <Textarea
            {...field}
            id={field.name}
            maxLength={maxLength}
            value={field.value ?? ""}
            aria-invalid={fieldState.invalid}
            className="min-h-32"
          />

          {helper && <FieldDescription>{helper}</FieldDescription>}
          <FieldError errors={[fieldState.error]} />
        </Field>
      )}
    />
  );
};
