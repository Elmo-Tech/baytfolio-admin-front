import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/shared/components/ui/chart";

import { usePlatformAnalytics } from "../hooks/use-platform-analytics";
import AnalyticsCard from "./analytics-card";

const chartConfig = {
  rooms: {
    label: "الغرف",
    color: "var(--color-brand-navy)",
  },
  packages: {
    label: "الباقات",
    color: "var(--color-brand-gold-strong)",
  },
} satisfies ChartConfig;

export default function ContentGrowthCard() {
  const { contentGrowth } = usePlatformAnalytics();

  return (
    <AnalyticsCard
      title="نمو المحتوى"
      description="مقارنة الغرف والباقات المنشورة خلال آخر 6 أشهر"
      footerLabel={contentGrowth.footerLabel}
      footerValue={contentGrowth.footerValue}
      className="lg:col-span-2"
    >
      <div className="flex h-full flex-col">
        <div className="mb-3 flex items-center justify-end gap-4 text-xs text-users-text-muted">
          {contentGrowth.series.map((series) => (
            <span key={series.key} className="flex items-center gap-1.5">
              <span
                className={`size-2 rounded-full bg-current ${series.colorClassName}`}
              />
              {series.label}
            </span>
          ))}
        </div>

        <div className="min-h-0 flex-1">
          <ChartContainer
            config={chartConfig}
            className="aspect-auto h-42.5 w-full"
          >
            <LineChart
              accessibilityLayer
              data={contentGrowth.points}
              margin={{ top: 12, right: 8, bottom: 0, left: 8 }}
            >
              <CartesianGrid
                vertical={false}
                strokeDasharray="3 4"
                className="stroke-users-table-divider"
              />

              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tick={{
                  fontSize: 10,
                  className: "fill-users-text-subtle",
                }}
              />

              <YAxis hide domain={[0, 240]} />

              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />

              <Line
                dataKey="rooms"
                type="linear"
                stroke="var(--color-rooms)"
                strokeWidth={2.5}
                dot={false}
              />

              <Line
                dataKey="packages"
                type="linear"
                stroke="var(--color-packages)"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ChartContainer>
        </div>
      </div>
    </AnalyticsCard>
  );
}
