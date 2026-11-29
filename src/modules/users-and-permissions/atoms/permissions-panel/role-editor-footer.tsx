import { BtnV2 } from "@/shared/components/common";

import { Save, X } from "lucide-react";

interface RoleEditorFooterProps {
  formId: string;
  hasUnsavedChanges: boolean;
  isSuperAdmin: boolean;
  onDiscardChanges: () => void;
}

export const RoleEditorFooter = ({
  formId,
  hasUnsavedChanges,
  isSuperAdmin,
  onDiscardChanges,
}: RoleEditorFooterProps) => {
  return (
    <footer className="flex flex-col gap-3 rounded-xl border border-border bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-[10px] leading-5 text-text-secondary">
        {hasUnsavedChanges
          ? "لديك تغييرات غير محفوظة على صلاحيات هذا الدور."
          : "لا توجد تغييرات غير محفوظة."}
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <BtnV2
          type="button"
          size="lg"
          variant="white"
          onClick={onDiscardChanges}
          disabled={!hasUnsavedChanges || isSuperAdmin}
        >
          <X className="size-3.5" />
          إلغاء التغييرات
        </BtnV2>

        <BtnV2
          type="submit"
          size="lg"
          form={formId}
          disabled={!hasUnsavedChanges || isSuperAdmin}
        >
          <Save className="size-3.5" />
          حفظ التعديلات على الدور
        </BtnV2>
      </div>
    </footer>
  );
};
