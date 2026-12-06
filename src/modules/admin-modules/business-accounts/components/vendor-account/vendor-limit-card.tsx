import { Progress } from "@/shared/components/ui";

import { cn } from "@/shared/utils/cn";

import type { UsageLimitView } from "../../types/business-accounts.types";

interface VendorLimitCardProps {
  limit: UsageLimitView;
}

export const VendorLimitCard = ({ limit }: VendorLimitCardProps) => {
  return (
    <article className="min-w-0 rounded-xl bg-card px-3.5 py-3 shadow-sm">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="truncate text-[11px] font-semibold text-dashboard-text-secondary">
          {limit.title}
        </h3>

        <p className="shrink-0 text-[13px] font-bold tabular-nums text-text-secondary">
          {limit.displayValue}
        </p>
      </div>

      <Progress
        value={limit.percentage}
        aria-label={limit.title}
        className="mt-2.5 w-full gap-0"
        trackClassName="h-1.5 bg-border-divider"
        indicatorClassName={cn("rounded-full", limit.toneStyle.bar)}
      />

      <div className="mt-2.5 flex items-center justify-between gap-2 text-[10px]">
        <span className="text-text-secondary">{limit.consumptionLabel}</span>

        <span className="shrink-0 font-medium text-text-secondary">
          {limit.remaining}
        </span>
      </div>
    </article>
  );
};
