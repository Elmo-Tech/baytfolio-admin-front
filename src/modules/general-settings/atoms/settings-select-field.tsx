import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/common";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/shared/components/ui";

import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

import type { SelectOption } from "../types/general-settings.types";

interface SettingsSelectFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label: string;
  helper?: string;
  options: SelectOption[];
  boxed?: boolean;
  triggerClassName?: string;
}

export const SettingsSelectField = <TFieldValues extends FieldValues>({
  control,
  name,
  label,
  helper,
  options,
  boxed = false,
  triggerClassName = "",
}: SettingsSelectFieldProps<TFieldValues>) => {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className={boxed ? "rounded-lg bg-light-sand/30 p-4" : undefined}>
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name} className="text-sm font-semibold">
              {label}
            </FieldLabel>

            {boxed && helper && <FieldDescription>{helper}</FieldDescription>}

            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger id={field.name} className={triggerClassName}>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                {options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {!boxed && helper && <FieldDescription>{helper}</FieldDescription>}

            <FieldError errors={[fieldState.error]} />
          </Field>
        </div>
      )}
    />
  );
};
