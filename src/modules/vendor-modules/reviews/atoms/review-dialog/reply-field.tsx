import { Textarea } from "@/shared/components/common";
import { Field, FieldError, FieldLabel } from "@/shared/components/ui";

import { Controller, type Control } from "react-hook-form";

import type { ReviewReplyValues } from "../../schemas/review-reply.schema";

interface ReplyFieldProps {
  control: Control<ReviewReplyValues>;
}

export const ReplyField = ({ control }: ReplyFieldProps) => {
  return (
    <Controller
      control={control}
      name="reply"
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <div className="flex items-center justify-between gap-3">
            <FieldLabel htmlFor={field.name}>
              رد المعرض
              <span className="text-destructive">*</span>
            </FieldLabel>
            <span className="text-[11px] text-text-secondary">حتى 500 حرف</span>
          </div>

          <Textarea
            {...field}
            id={field.name}
            maxLength={500}
            value={field.value ?? ""}
            placeholder="اكتب رد المعرض على تقييم العميل..."
            aria-invalid={fieldState.invalid}
            className="min-h-32 bg-white"
          />

          <FieldError errors={[fieldState.error]} />
        </Field>
      )}
    />
  );
};
