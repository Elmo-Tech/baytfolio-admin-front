import { BtnV2 } from "@/shared/components/common";
import { Badge } from "@/shared/components/ui";

import { CheckCheck, Info, RotateCcw, ShieldAlert } from "lucide-react";

import type { RoleSummary } from "../../types/users-and-permissions.types";

interface RoleEditorHeaderProps {
  role: RoleSummary;
  isSuperAdmin: boolean;
  selectedPermissionCount: number;
  allEditablePermissionsSelected: boolean;
  onToggleAll: () => void;
  onRestoreDefaults: () => void;
}

export const RoleEditorHeader = ({
  role,
  isSuperAdmin,
  selectedPermissionCount,
  allEditablePermissionsSelected,
  onToggleAll,
  onRestoreDefaults,
}: RoleEditorHeaderProps) => {
  return (
    <section className="rounded-xl border border-border bg-white p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-inter text-base font-bold text-primary">
              {role.label}
            </h2>

            <Badge variant="outline" className="text-[10px]">
              {isSuperAdmin ? "وصول كامل" : "دور إداري"}
            </Badge>
          </div>

          <p className="mt-1 text-[11px] leading-5 text-text-secondary">
            {role.description}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-3 text-[10px] text-text-secondary">
            <span>{role.members} مستخدم مرتبط بالدور</span>

            <span>{selectedPermissionCount} صلاحية نشطة</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <BtnV2
            type="button"
            size="lg"
            variant="white"
            onClick={onToggleAll}
            disabled={isSuperAdmin}
          >
            <CheckCheck className="size-3.5" />
            {allEditablePermissionsSelected
              ? "إلغاء تحديد المعروض"
              : "تحديد المعروض"}
          </BtnV2>

          <BtnV2
            type="button"
            size="lg"
            variant="white"
            onClick={onRestoreDefaults}
            disabled={isSuperAdmin}
          >
            <RotateCcw className="size-3.5" />
            استعادة الافتراضي
          </BtnV2>
        </div>
      </div>

      <div
        className={`mt-4 flex items-start gap-2 rounded-lg border px-3 py-2 ${
          isSuperAdmin
            ? "border-status-pending-bg bg-status-pending-bg/40"
            : "border-accent/20 bg-accent/5"
        }`}
      >
        {isSuperAdmin ? (
          <ShieldAlert className="mt-0.5 size-4 shrink-0 text-accent" />
        ) : (
          <Info className="mt-0.5 size-4 shrink-0 text-accent" />
        )}

        <p className="text-[10px] leading-5 text-text-secondary">
          {isSuperAdmin
            ? "دور Super Admin محمي ويحتفظ بكامل صلاحيات النظام. لا يمكن تعديل صلاحياته."
            : "تُطبّق الصلاحيات على جميع المستخدمين المرتبطين بالدور بعد حفظ التغييرات."}
        </p>
      </div>
    </section>
  );
};
