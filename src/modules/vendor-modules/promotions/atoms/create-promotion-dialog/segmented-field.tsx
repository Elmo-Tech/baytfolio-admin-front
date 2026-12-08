import {
  Field,
  FieldError,
  FieldLabel,
  RadioGroup,
  RadioGroupItem,
} from "@/shared/components/ui";

import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import type { LucideIcon } from "lucide-react";

interface SegmentedOption {
  value: string;
  label: string;
  icon: LucideIcon;
}

interface SegmentedFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label: string;
  options: readonly SegmentedOption[];
  onValueChange?: (value: string) => void;
}

export const SegmentedField = <TFieldValues extends FieldValues>({
  control,
  name,
  label,
  options,
  onValueChange,
}: SegmentedFieldProps<TFieldValues>) => {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel>
            {label}
            <span className="text-destructive">*</span>
          </FieldLabel>

          <RadioGroup
            value={field.value}
            onValueChange={(value) => {
              field.onChange(value);
              onValueChange?.(value);
            }}
            className="grid grid-cols-2 gap-1 rounded-xl border border-border bg-white p-1"
          >
            {options.map((option) => {
              const Icon = option.icon;

              return (
                <label
                  key={option.value}
                  className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    field.value === option.value
                      ? "bg-brand-navy text-primary-foreground"
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  <RadioGroupItem value={option.value} className="sr-only" />
                  <Icon className="size-4" />
                  {option.label}
                </label>
              );
            })}
          </RadioGroup>

          <FieldError errors={[fieldState.error]} />
        </Field>
      )}
    />
  );
};
