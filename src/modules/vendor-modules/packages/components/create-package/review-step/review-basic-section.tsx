import { Badge } from "@/shared/components/ui";
import { ReviewSectionHeader } from "./review-section-header";

import { packageReviewBasic } from "../../../data/create-package.data";

interface ReviewBasicSectionProps {
  onEdit: () => void;
}

export const ReviewBasicSection = ({ onEdit }: ReviewBasicSectionProps) => {
  return (
    <div className="space-y-3">
      <ReviewSectionHeader title="المعلومات الأساسية" onEdit={onEdit} />

      <div className="flex flex-wrap items-start gap-4 rounded-xl border border-border-divider bg-background p-4">
        <img
          src={packageReviewBasic.image}
          alt={packageReviewBasic.name}
          className="h-28 w-44 shrink-0 rounded-lg object-cover"
        />

        <div className="flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-bold text-text-primary">
              {packageReviewBasic.name}
            </p>
            <Badge className="bg-white text-text-secondary">
              كود المعرض الداخلي: {packageReviewBasic.code}
            </Badge>
          </div>
          <p className="text-xs leading-6 text-text-secondary">
            {packageReviewBasic.description}
          </p>
        </div>
      </div>
    </div>
  );
};
