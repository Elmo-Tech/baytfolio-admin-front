import {
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui";

import { Pencil, UserPlus } from "lucide-react";

import type {
  TeamUser,
  UserFormMode,
} from "../../types/users-and-permissions.types";

interface UserDialogHeaderProps {
  mode: UserFormMode;
  user?: TeamUser;
}

export const UserDialogHeader = ({ mode, user }: UserDialogHeaderProps) => {
  const isCreate = mode === "create";
  const Icon = isCreate ? UserPlus : Pencil;

  return (
    <DialogHeader className="flex-row items-start justify-between gap-4 border-b border-border/60 pb-5 text-start">
      <div className="flex items-start gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-white text-accent">
          <Icon className="size-5" />
        </span>

        <div>
          <DialogTitle className="text-base font-bold text-primary">
            {isCreate
              ? "إضافة مستخدم إداري جديد"
              : `تعديل بيانات المستخدم ${user?.name ?? ""}`}
          </DialogTitle>

          <DialogDescription className="mt-1 text-xs leading-5 text-text-secondary">
            {isCreate
              ? "أنشئ حساباً إدارياً وحدّد دوره الوظيفي والصلاحيات المرتبطة به."
              : "حدّث البيانات الأساسية للمستخدم واضبط وصوله إلى بوابة الإدارة."}
          </DialogDescription>
        </div>
      </div>
    </DialogHeader>
  );
};
