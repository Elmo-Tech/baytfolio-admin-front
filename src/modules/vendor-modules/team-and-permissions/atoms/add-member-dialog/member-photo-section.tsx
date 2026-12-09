import { BtnV2 } from "@/shared/components/common";

import { User } from "lucide-react";

export const MemberPhotoSection = () => {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-border bg-white p-4">
      <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-muted text-text-secondary">
        <User className="size-6" />
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold text-text-primary">
          الصورة الشخصية{" "}
          <span className="font-medium text-text-secondary">(اختياري)</span>
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <BtnV2 type="button" variant="white" size="sm">
            رفع صورة
          </BtnV2>
          <span className="text-xs text-text-secondary">PNG, JPG حتى 2MB</span>
        </div>
      </div>
    </div>
  );
};
