import { Field, FieldError, FieldLabel, Input } from "@/shared/components/ui";

import { Controller, type Control } from "react-hook-form";
import type { UserFormValues } from "../../schemas/user-form.schema";

interface UserPersonalFieldsProps {
  control: Control<UserFormValues>;
}

export const UserPersonalFields = ({ control }: UserPersonalFieldsProps) => {
  return (
    <section className="grid gap-4 sm:grid-cols-2">
      <Controller
        control={control}
        name="name"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="gap-1.5">
            <FieldLabel htmlFor="team-user-name">الاسم</FieldLabel>

            <Input
              {...field}
              id="team-user-name"
              type="text"
              placeholder="مثال: محمد أحمد"
              aria-invalid={fieldState.invalid}
              className="h-11 bg-background shadow-none"
            />

            <FieldError errors={[fieldState.error]} />
          </Field>
        )}
      />

      <Controller
        control={control}
        name="email"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="gap-1.5">
            <FieldLabel htmlFor="team-user-email">البريد الإلكتروني</FieldLabel>

            <Input
              {...field}
              id="team-user-email"
              type="email"
              placeholder="user@baytfolio.com"
              aria-invalid={fieldState.invalid}
              className="text-start h-11 bg-background shadow-none"
            />

            <FieldError errors={[fieldState.error]} />
          </Field>
        )}
      />
    </section>
  );
};
