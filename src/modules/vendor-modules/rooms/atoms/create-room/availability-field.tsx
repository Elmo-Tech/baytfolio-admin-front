import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  RadioGroup,
  RadioGroupItem,
} from "@/shared/components/ui";

import { CheckCircle2 } from "lucide-react";
import { Controller, type Control } from "react-hook-form";

import type { CreateRoomValues } from "../../types/rooms.types";

const availabilityOptions = [
  { value: "available", label: "متاحة" },
  { value: "unavailable", label: "غير متاحة" },
] as const;

interface AvailabilityFieldProps {
  control: Control<CreateRoomValues>;
}

export const AvailabilityField = ({ control }: AvailabilityFieldProps) => {
  return (
    <Controller
      control={control}
      name="availability"
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel>
            حالة التوفر
            <span className="text-destructive">*</span>
          </FieldLabel>

          <RadioGroup
            value={field.value}
            onValueChange={field.onChange}
            className="grid gap-3 sm:grid-cols-2"
          >
            {availabilityOptions.map((option) => {
              const isSelected = field.value === option.value;

              return (
                <label
                  key={option.value}
                  className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3.5 text-sm font-medium transition-colors ${
                    isSelected
                      ? "border-brand-navy bg-brand-navy/5 text-text-primary"
                      : "border-border bg-background text-text-secondary"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <RadioGroupItem value={option.value} />
                    {option.label}
                  </span>
                  {isSelected && (
                    <CheckCircle2 className="size-5 text-brand-navy" />
                  )}
                </label>
              );
            })}
          </RadioGroup>

          <FieldDescription>
            مستقلة عن حالة نشر الغرفة (يمكن نشر غرفة محددة كغير متاحة مؤقتاً).
          </FieldDescription>
          <FieldError errors={[fieldState.error]} />
        </Field>
      )}
    />
  );
};
