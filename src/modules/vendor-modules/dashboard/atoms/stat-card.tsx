import { Card } from "@/shared/components/ui";

import { dashboardStatsPresentation } from "../constants/dashboard-stats.constants";
import type { DashboardStat } from "../data/dashboard-stats.data";

interface StatCardProps {
  stat: DashboardStat;
}

export const StatCard = ({ stat }: StatCardProps) => {
  const presentation = dashboardStatsPresentation[stat.key];
  const Icon = presentation.icon;

  return (
    <Card className="gap-0 rounded-xl border-border-subtle p-5 shadow-none">
      <div className="flex items-center gap-2.5">
        <span
          className={`flex size-9 items-center justify-center rounded-lg ${presentation.iconClassName}`}
        >
          <Icon className="size-4.5" />
        </span>

        <span className="text-sm font-medium text-text-secondary">
          {stat.label}
        </span>
      </div>

      <span className="mt-4 text-3xl font-bold leading-8 text-text-primary">
        {stat.value}
      </span>

      <span className="mt-1.5 text-xs text-text-secondary">{stat.caption}</span>
    </Card>
  );
};
