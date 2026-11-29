import { businessAccountsCopy } from "../../constants/business-accounts.constants";

import type { BusinessAccountPlan } from "../../types/business-accounts.types";

interface VendorPlanSummaryProps {
  plan: BusinessAccountPlan;
}

export const VendorPlanSummary = ({ plan }: VendorPlanSummaryProps) => {
  return (
    <div>
      <p className="text-[10px] font-medium text-text-muted">
        {businessAccountsCopy.currentPlanLabel}
      </p>

      <p className="mt-1.5 text-[15px] font-bold text-text-primary">
        {plan.name} <span className="text-[13px]">({plan.previewNameEn})</span>
      </p>

      <p className="mt-1 text-[10px] text-users-text-secondary">
        {businessAccountsCopy.validUntil} {plan.validUntil} • {plan.renewal}
      </p>
    </div>
  );
};
