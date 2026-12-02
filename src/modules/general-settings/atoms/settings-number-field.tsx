import {
  Field,
  FieldError,
  FieldLabel,
  FieldDescription,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/shared/components/ui";

import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

interface SettingsNumberFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label: string;
  helper?: string;
  suffix: string;
  boxed?: boolean;
}

export const SettingsNumberField = <TFieldValues extends FieldValues>({
  control,
  name,
  label,
  helper,
  suffix,
  boxed = false,
}: SettingsNumberFieldProps<TFieldValues>) => {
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

            <InputGroup className="h-11 px-3 bg-white">
              <InputGroupInput
                {...field}
                id={field.name}
                type="number"
                value={Number.isNaN(field.value) ? "" : (field.value ?? "")}
                onChange={(event) => field.onChange(event.target.valueAsNumber)}
                aria-invalid={fieldState.invalid}
              />

              <InputGroupAddon align="inline-end">
                <InputGroupText className="text-xs text-text-secondary">
                  {suffix}
                </InputGroupText>
              </InputGroupAddon>
            </InputGroup>

            {!boxed && helper && <FieldDescription>{helper}</FieldDescription>}

            <FieldError errors={[fieldState.error]} />
          </Field>
        </div>
      )}
    />
  );
};
