import { BtnV2 } from "@/shared/components/common";

import { Pencil, type LucideIcon } from "lucide-react";

interface ReviewCardHeaderProps {
  icon: LucideIcon;
  title: string;
  onEdit: () => void;
}

export const ReviewCardHeader = ({
  icon: Icon,
  title,
  onEdit,
}: ReviewCardHeaderProps) => {
  return (
    <header className="flex items-center justify-between gap-3 border-b border-border-divider bg-background px-5 py-4">
      <h2 className="flex items-center gap-2 text-base font-bold text-text-primary">
        <Icon className="size-5 text-text-secondary" />
        {title}
      </h2>
      <BtnV2 type="button" variant="white" size="sm" onClick={onEdit}>
        <Pencil className="size-3.5" />
        تعديل
      </BtnV2>
    </header>
  );
};
