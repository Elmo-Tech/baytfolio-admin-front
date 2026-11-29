import { Progress } from "@/shared/components/ui";

import { cn } from "@/shared/utils/cn";

import {
  businessAccountClassNames,
  businessAccountsCopy,
} from "../constants/business-accounts.constants";

import type { UsageLimitView } from "../types/business-accounts.types";

interface BusinessLimitCardProps {
  limit: UsageLimitView;
}

export const BusinessLimitCard = ({ limit }: BusinessLimitCardProps) => {
  const Icon = limit.icon;

  return (
    <article className="min-w-0 rounded-2xl bg-card p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className={cn(
              "flex size-8 shrink-0 items-center justify-center rounded-lg",
              limit.toneStyle.icon,
            )}
          >
            <Icon className="size-4" />
          </span>

          <h3 className="truncate text-[13px] font-bold text-text-primary">
            {limit.title}
          </h3>
        </div>

        <span
          className={cn(
            "rounded-md px-2 py-1 text-[11px] font-bold",
            businessAccountClassNames.percentBadge,
          )}
        >
          {limit.percentage}%
        </span>
      </div>

      <p className="mt-4 text-right text-lg font-bold text-text-primary">
        {limit.displayValue}
      </p>

      <Progress
        value={limit.percentage}
        aria-label={limit.title}
        className="mt-3 w-full gap-0"
        trackClassName={cn("h-2", businessAccountClassNames.track)}
        indicatorClassName={cn("rounded-full", limit.toneStyle.bar)}
      />

      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="shrink-0 text-[10px] text-text-secondary">
          {businessAccountsCopy.remainingLabel}
        </span>

        <p className="text-left text-[10px] leading-4 text-text-secondary">
          {limit.remaining}
        </p>
      </div>
    </article>
  );
};
