import { Check } from "lucide-react";

import { BtnV2 } from "@/shared/components/common";

import { showroomIdentityFormId } from "../constants/showroom-profile.constants";

interface ShowroomSaveBarProps {
  onCancel: () => void;
}

export const ShowroomSaveBar = ({ onCancel }: ShowroomSaveBarProps) => {
  return (
    <div className="sticky bottom-0 z-40 mt-1 flex flex-wrap justify-end gap-4 rounded-xl border border-border bg-white px-5 py-4 shadow-sm">
      <BtnV2 type="button" variant="white" onClick={onCancel}>
        إلغاء التغييرات
      </BtnV2>

      <BtnV2 type="submit" form={showroomIdentityFormId}>
        <Check className="size-4" />
        حفظ التغييرات
      </BtnV2>
    </div>
  );
};
