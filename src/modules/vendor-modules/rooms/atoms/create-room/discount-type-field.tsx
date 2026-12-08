import {
  Field,
  FieldError,
  FieldLabel,
  RadioGroup,
  RadioGroupItem,
} from "@/shared/components/ui";

import { Controller, type Control } from "react-hook-form";

import { discountOptions } from "../../constants/rooms.constants";

import type { CreateRoomValues } from "../../types/rooms.types";

interface DiscountTypeFieldProps {
  control: Control<CreateRoomValues>;
}

export const DiscountTypeField = ({ control }: DiscountTypeFieldProps) => {
  return (
    <Controller
      control={control}
      name="discountType"
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel>
            الخصم
            <span className="text-xs font-normal text-text-secondary">
              (اختياري)
            </span>
          </FieldLabel>

          <RadioGroup
            value={field.value}
            onValueChange={field.onChange}
            className="grid grid-cols-3 gap-1 rounded-xl bg-background p-1"
          >
            {discountOptions.map((option) => (
              <label
                key={option.value}
                className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  field.value === option.value
                    ? "bg-brand-navy text-primary-foreground"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                <RadioGroupItem value={option.value} className="sr-only" />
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
