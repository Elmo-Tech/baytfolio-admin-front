import {
  Field,
  FieldError,
  FieldLabel,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/shared/components/ui";

import { Controller, type Control } from "react-hook-form";

import type { CreatePromotionValues } from "../../schemas/create-promotion.schema";

interface DaysFieldProps {
  control: Control<CreatePromotionValues>;
}

export const DaysField = ({ control }: DaysFieldProps) => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <Controller
        control={control}
        name="days"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>
              عدد الأيام
              <span className="text-destructive">*</span>
            </FieldLabel>

            <InputGroup className="h-11 bg-white px-3">
              <InputGroupInput
                id={field.name}
                type="number"
                min={1}
                value={field.value ?? ""}
                onChange={(event) => field.onChange(event.target.valueAsNumber)}
                onBlur={field.onBlur}
                aria-invalid={fieldState.invalid}
                className="h-full"
              />
              <InputGroupAddon>أيام</InputGroupAddon>
            </InputGroup>

            <FieldError errors={[fieldState.error]} />
          </Field>
        )}
      />

      <Field>
        <FieldLabel>سعر اليوم</FieldLabel>
        <div className="flex h-11 items-center justify-between rounded-xl border border-border bg-white px-3 text-sm">
          <span className="font-bold text-text-primary">250 ج.م</span>
          <span className="text-text-secondary">/ يوم</span>
        </div>
      </Field>
    </div>
  );
};
