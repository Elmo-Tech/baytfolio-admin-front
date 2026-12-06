import { Badge } from "@/shared/components/ui";
import { VendorLimitCard } from "./vendor-limit-card";
import { VendorPlanSummary } from "./vendor-plan-summary";

import {
  businessAccountClassNames,
  businessAccountsCopy,
} from "../../constants/business-accounts.constants";

import type {
  BusinessAccount,
  UsageLimitView,
} from "../../types/business-accounts.types";

interface VendorDashboardPreviewProps {
  account: BusinessAccount;
  limits: UsageLimitView[];
}

export const VendorDashboardPreview = ({
  account,
  limits,
}: VendorDashboardPreviewProps) => {
  return (
    <section className="rounded-2xl bg-card p-5 shadow-sm sm:p-6">
      <header className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-[15px] font-bold text-text-primary">
              {businessAccountsCopy.vendorPreviewTitle}
            </h2>

            <span className="text-[11px] font-medium text-users-text-secondary">
              ({businessAccountsCopy.vendorPreviewTitleEn})
            </span>

            <Badge className={businessAccountClassNames.previewBadge}>
              {businessAccountsCopy.previewOnly}
            </Badge>
          </div>

          <p className="mt-2 text-[11px] text-text-secondary">
            {businessAccountsCopy.previewNote}
          </p>
        </div>

        <p className="max-w-sm text-[11px] leading-5 text-users-text-secondary lg:text-left">
          {businessAccountsCopy.previewPrivacyNote}
        </p>
      </header>

      <div className="mt-5 rounded-xl bg-surface-admin p-5">
        <VendorPlanSummary plan={account.plan} />

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {limits.map((limit) => (
            <VendorLimitCard key={limit.key} limit={limit} />
          ))}
        </div>
      </div>
    </section>
  );
};
