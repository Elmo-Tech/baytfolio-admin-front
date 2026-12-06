import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/shared/components/ui";

import { activityData } from "../api/analytics.mock";
import { ACTIVITY_CHART_SERIES } from "../constants/platform-activity-chart";

const chartConfig = Object.fromEntries(
  ACTIVITY_CHART_SERIES.map((series) => [
    series.key,
    { label: series.label, color: series.color },
  ]),
) satisfies ChartConfig;

export default function PlatformActivityChart() {
  return (
    <section className="rounded-lg border border-border-subtle bg-card p-4 shadow-sm sm:p-5">
      <div className="flex flex-col justify-between gap-3 border-b border-border-divider pb-4 sm:flex-row sm:items-start">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-5 w-1 rounded-full bg-status-info-fg" />
            <h2 className="font-bold text-text-primary">
              نشاط المنصة خلال الفترة
            </h2>
          </div>
          <p className="mt-1 text-xs text-text-muted">
            توزيع النشر، التسجيل، والحملات مقسمة على أسابيع شهر مايو الأربعة
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {ACTIVITY_CHART_SERIES.map((series) => (
            <div
              key={series.key}
              className="flex items-center gap-1.5 text-[11px] text-text-secondary"
            >
              <span
                className="size-2.5 rounded-sm"
                style={{ backgroundColor: series.color }}
              />
              {series.label}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 w-full overflow-x-auto">
        <ChartContainer
          config={chartConfig}
          dir="ltr"
          className="aspect-auto h-87.75 w-full min-w-140"
        >
          <BarChart accessibilityLayer data={activityData}>
            <CartesianGrid
              vertical={false}
              stroke="var(--color-border-divider)"
              strokeDasharray="3 4"
            />

            <XAxis
              dataKey="week"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tick={{ fontSize: 12, fill: "var(--color-text-secondary)" }}
            />

            <YAxis
              domain={[0, 60]}
              ticks={[0, 15, 30, 45, 60]}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tick={{ fontSize: 12, fill: "var(--color-text-muted)" }}
            />

            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />

            {ACTIVITY_CHART_SERIES.map((series) => (
              <Bar
                key={series.key}
                dataKey={series.key}
                fill={`var(--color-${series.key})`}
                radius={[2, 2, 0, 0]}
              />
            ))}
          </BarChart>
        </ChartContainer>
      </div>
    </section>
  );
}
