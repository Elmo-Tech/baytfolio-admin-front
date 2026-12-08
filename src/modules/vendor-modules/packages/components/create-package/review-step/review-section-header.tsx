import type { ReactNode } from "react";

import { BtnV2 } from "@/shared/components/common";

import { Pencil } from "lucide-react";

interface ReviewSectionHeaderProps {
  title: string;
  badge?: ReactNode;
  onEdit: () => void;
}

export const ReviewSectionHeader = ({
  title,
  badge,
  onEdit,
}: ReviewSectionHeaderProps) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h3 className="flex items-center gap-2 text-base font-bold text-text-primary">
        <span className="size-2 rounded-full bg-brand-navy" />
        {title}
        {badge}
      </h3>
      <BtnV2 type="button" variant="link" className="gap-1.5" onClick={onEdit}>
        <Pencil className="size-3.5" />
        تعديل
      </BtnV2>
    </div>
  );
};
