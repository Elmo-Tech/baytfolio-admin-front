import { PolarAngleAxis, RadialBar, RadialBarChart } from "recharts";
import { ChartContainer, type ChartConfig } from "@/shared/components/ui";

import type { UsageLimit } from "../data/usage-limits.data";

const chartConfig = {
  value: { label: "الاستخدام", color: "var(--color-brand-navy)" },
} satisfies ChartConfig;

interface UsageRingProps {
  limit: UsageLimit;
}

export const UsageRing = ({ limit }: UsageRingProps) => {
  const percent = Math.round((limit.used / limit.total) * 100);
  const remaining = limit.total - limit.used;

  const chartData = [{ name: limit.label, value: percent }];

  return (
    <div className="flex flex-col items-center">
      <div className="relative size-32">
        <ChartContainer config={chartConfig} className="size-full">
          <RadialBarChart
            data={chartData}
            startAngle={90}
            endAngle={450}
            innerRadius="78%"
            outerRadius="100%"
          >
            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />

            <RadialBar
              dataKey="value"
              cornerRadius={10}
              fill="var(--color-brand-navy)"
              background={{ fill: "var(--color-border-divider)" }}
            />
          </RadialBarChart>
        </ChartContainer>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-bold text-text-primary">
            {percent}%
          </span>
        </div>
      </div>

      <h3 className="mt-2 text-sm font-bold text-text-primary">
        {limit.label}
      </h3>

      <span className="mt-0.5 text-xs text-text-secondary">
        {limit.used} / {limit.total}
      </span>

      <span className="mt-0.5 text-[11px] text-text-muted">
        متبقي {remaining} {limit.unit}
      </span>
    </div>
  );
};
