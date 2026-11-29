import { BtnV2 } from "@/shared/components/common";
import { FieldDescription } from "@/shared/components/ui";
import { PasswordField } from "@/modules/auth";

import { RotateCcw } from "lucide-react";

import { Controller, type Control } from "react-hook-form";
import type { UserFormValues } from "../../schemas/user-form.schema";

import type { UserFormMode } from "../../types/users-and-permissions.types";

interface UserPasswordSectionProps {
  control: Control<UserFormValues>;
  mode: UserFormMode;
}

export const UserPasswordSection = ({
  control,
  mode,
}: UserPasswordSectionProps) => {
  const isCreate = mode === "create";

  return (
    <Controller
      control={control}
      name="password"
      render={({ field, fieldState }) => (
        <section className="space-y-2 rounded-lg border border-border bg-background/50 py-2 px-4">
          <div className="flex items-center justify-between gap-3">
            {!isCreate && (
              <BtnV2
                type="button"
                size="xs"
                variant="white"
                onClick={() => field.onChange("")}
                className="gap-1"
              >
                <RotateCcw className="size-3" />
                إعادة تعيين كلمة المرور
              </BtnV2>
            )}
          </div>

          <PasswordField
            {...field}
            control={control}
            aria-invalid={fieldState.invalid}
            placeholder={
              isCreate
                ? "أدخل كلمة المرور (8 أحرف على الأقل)"
                : "اتركها فارغة للإبقاء على الحالية"
            }
            autoComplete="new-password"
          />

          <FieldDescription className="text-[11px] leading-5">
            {!isCreate &&
              "لا يتم عرض كلمة المرور الحالية لأسباب أمنية. تخضع كلمة المرور الجديدة لسياسات التشفير المعتمدة في المنصة."}
          </FieldDescription>
        </section>
      )}
    />
  );
};
