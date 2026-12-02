import { Pie, PieChart, Sector, type PieSectorShapeProps } from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/shared/components/ui";

import { usePlatformAnalytics } from "../hooks/use-platform-analytics";
import AnalyticsCard from "./analytics-card";

const chartConfig = {
  count: {
    label: "معرض",
  },
  active: {
    label: "نشطة",
    color: "var(--color-success)",
  },
  pending: {
    label: "قيد التفعيل",
    color: "var(--color-info)",
  },
  suspended: {
    label: "موقوفة",
    color: "var(--color-destructive)",
  },
  closed: {
    label: "مغلقة",
    color: "var(--color-text-muted)",
  },
} satisfies ChartConfig;

export default function ShowroomStatusCard() {
  const { showroomStatus } = usePlatformAnalytics();

  return (
    <AnalyticsCard
      title="حالة المعارض"
      description="توزيع المعارض المسجلة حسب الوضع التشغيلي"
      footerLabel={showroomStatus.footerLabel}
      footerValue={showroomStatus.footerValue}
      headerBadge={
        <span className="shrink-0 whitespace-nowrap rounded border border-users-panel-border bg-users-table-divider px-2 py-0.5 text-[11px] font-medium text-users-text-muted">
          {showroomStatus.total} معرض
        </span>
      }
    >
      <div className="flex h-full min-w-0 flex-col items-center justify-center gap-5 @sm/card:flex-row min-[1022px]:max-[1279px]:flex-row min-[1023px]:max-[1180px]:flex-col!">
        <div className="relative size-32 shrink-0 @sm/card:size-36 min-[1022px]:max-[1279px]:size-36 min-[1023px]:max-[1180px]:size-32!">
          <ChartContainer
            config={chartConfig}
            className="aspect-auto size-full z-20"
          >
            <PieChart accessibilityLayer>
              <ChartTooltip
                cursor={false}
                allowEscapeViewBox={{ x: true, y: true }}
                position={{ y: 0 }}
                offset={12}
                content={<ChartTooltipContent nameKey="key" hideLabel />}
              />

              <Pie
                data={showroomStatus.statuses}
                dataKey="count"
                nameKey="key"
                innerRadius="72%"
                outerRadius="100%"
                strokeWidth={0}
                shape={(props: PieSectorShapeProps, index: number) => (
                  <Sector
                    {...props}
                    fill={`var(--color-${showroomStatus.statuses[index]?.key})`}
                    strokeWidth={0}
                  />
                )}
              />
            </PieChart>
          </ChartContainer>

          <div className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center">
            <strong className="text-xl font-bold text-users-text-primary">
              {showroomStatus.total}
            </strong>
            <span className="text-[10px] text-users-text-muted">معرض</span>
          </div>
        </div>

        <div className="grid w-full min-w-0 max-w-full grid-cols-1 gap-3 @sm/card:w-auto @sm/card:min-w-45 min-[1022px]:max-[1279px]:w-auto min-[1022px]:max-[1279px]:min-w-45 min-[1023px]:max-[1180px]:w-full! min-[1023px]:max-[1180px]:min-w-0!">
          {showroomStatus.statuses.map((status) => (
            <div
              key={status.key}
              className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-2 text-xs"
            >
              <span
                className={`size-2 shrink-0 rounded-full ${status.dotClassName}`}
              />
              <span
                dir="rtl"
                className="min-w-16 max-w-full text-right text-users-text-muted"
              >
                {status.label}
              </span>
              <strong
                dir="ltr"
                className="whitespace-nowrap text-left text-users-text-primary"
              >
                {status.percentage}% ({status.count})
              </strong>
            </div>
          ))}
        </div>
      </div>
    </AnalyticsCard>
  );
}
