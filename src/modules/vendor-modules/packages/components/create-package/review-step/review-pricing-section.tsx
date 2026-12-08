import { Badge } from "@/shared/components/ui";
import { ReviewSectionHeader } from "./review-section-header";

import { PiggyBank } from "lucide-react";

interface ReviewPricingSectionProps {
  onEdit: () => void;
}

export const ReviewPricingSection = ({ onEdit }: ReviewPricingSectionProps) => {
  return (
    <div className="space-y-3">
      <ReviewSectionHeader title="التسعير" onEdit={onEdit} />

      <div className="grid gap-4 rounded-xl border border-border-divider bg-background p-4 sm:grid-cols-3">
        <div>
          <p className="text-xs text-text-secondary">إجمالي أسعار الغرف</p>
          <p className="mt-1 text-lg font-bold text-text-primary">
            240,000 <span className="text-[11px] font-medium">ج.م</span>
          </p>
        </div>

        <div>
          <p className="text-xs text-text-secondary">سعر الباقة المعروض</p>
          <p className="mt-1 text-lg font-bold text-text-primary">
            200,000 <span className="text-[11px] font-medium">ج.م</span>
          </p>
        </div>

        <div>
          <p className="text-xs text-text-secondary">التوفير للعميل</p>
          <Badge className="mt-1 gap-1.5 bg-success/10 px-3 py-1.5 text-success">
            <PiggyBank className="size-4" />
            40,000 ج.م (خصم 17%)
          </Badge>
        </div>
      </div>
    </div>
  );
};
