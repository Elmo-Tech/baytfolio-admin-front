import { useId } from "react";

import {
  Dialog,
  DialogContent,
  DialogTrigger,
  FieldSet,
} from "@/shared/components/ui";
import { UserDialogFooter } from "../../atoms/user-dialog/user-dialog-footer";
import { UserDialogHeader } from "../../atoms/user-dialog/user-dialog-header";
import { UserPasswordSection } from "../../atoms/user-dialog/user-password-section";
import { UserPersonalFields } from "../../atoms/user-dialog/user-personal-fields";
import { UserRoleFields } from "../../atoms/user-dialog/user-role-fields";

import { AlertTriangle } from "lucide-react";

import { useForm, useWatch, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createUserSchema,
  updateUserSchema,
  type UserFormValues,
} from "../../schemas/user-form.schema";

import type {
  TeamUser,
  UserFormMode,
} from "../../types/users-and-permissions.types";

interface UserDialogProps {
  dialogTrigger: React.ReactNode;
  mode: UserFormMode;
  user?: TeamUser;
}

export const UserDialog = ({ dialogTrigger, mode, user }: UserDialogProps) => {
  const formId = useId().replace(/:/g, "");
  const isCreate = mode === "create";

  const form = useForm<UserFormValues>({
    resolver: zodResolver(
      isCreate ? createUserSchema : updateUserSchema,
    ) as Resolver<UserFormValues>,
    defaultValues: {
      name: user?.name ?? "",
      email: user?.email ?? "",
      role: user?.role ?? "commercial_admin",
      status: user?.status ?? "active",
      password: "",
    },
  });

  const status = useWatch({ control: form.control, name: "status" });

  const onSubmit = () => {};

  return (
    <Dialog>
      <DialogTrigger asChild>{dialogTrigger}</DialogTrigger>

      <DialogContent className="max-h-[92dvh] overflow-y-auto sm:max-w-180">
        <UserDialogHeader mode={mode} user={user} />

        <form id={formId} onSubmit={form.handleSubmit(onSubmit)}>
          <FieldSet className="bg-white rounded-xl gap-5 px-6 py-5">
            <UserPersonalFields control={form.control} />

            <UserRoleFields control={form.control} mode={mode} />

            <UserPasswordSection control={form.control} mode={mode} />

            {status === "suspended" && (
              <p className="flex items-start gap-2 rounded-lg bg-status-suspended-bg px-3 py-2 text-[11px] leading-5 text-status-suspended-fg">
                <AlertTriangle className="mt-0.5 size-3.5 shrink-0" />
                لن يتمكن المستخدم من الدخول إلى بوابة الإدارة أو تنفيذ أي عمليات
                حتى يتم إعادة تفعيل حسابه.
              </p>
            )}
          </FieldSet>

          <UserDialogFooter
            mode={mode}
            formId={formId}
            isSubmitting={form.formState.isSubmitting}
          />
        </form>
      </DialogContent>
    </Dialog>
  );
};
