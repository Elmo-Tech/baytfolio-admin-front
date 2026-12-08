import { BtnV2 } from "@/shared/components/common";
import { SectionCard } from "../../../atoms/create-package/section-card";
import { ReviewBasicSection } from "./review-basic-section";
import { ReviewContentsSection } from "./review-contents-section";
import { ReviewPricingSection } from "./review-pricing-section";

import { ClipboardCheck, Eye } from "lucide-react";

import type { CreatePackageStepKey } from "../../../types/packages.types";

interface ReviewPackageStepProps {
  onStepChange: (step: CreatePackageStepKey) => void;
}

export const ReviewPackageStep = ({ onStepChange }: ReviewPackageStepProps) => {
  return (
    <SectionCard
      icon={ClipboardCheck}
      title="مراجعة الباقة"
      description="تأكد من البيانات التالية قبل النشر."
      details={
        <BtnV2 type="button" variant="white" size="sm">
          <Eye className="size-4" />
          معاينة الباقة
        </BtnV2>
      }
    >
      <ReviewBasicSection onEdit={() => onStepChange("basic")} />
      <ReviewContentsSection onEdit={() => onStepChange("contents")} />
      <ReviewPricingSection onEdit={() => onStepChange("contents")} />
    </SectionCard>
  );
};
