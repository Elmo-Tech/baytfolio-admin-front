import { Cell, Pie, PieChart } from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/shared/components/ui";

import {
  contentStatusColors,
  contentStatusIcons,
} from "../constants/content-status.constants";
import type { ContentStatusGroup } from "../data/content-status.data";

const chartConfig = {
  published: { label: "منشورة" },
  unpublished: { label: "غير منشورة" },
} satisfies ChartConfig;

interface StatusDonutProps {
  group: ContentStatusGroup;
}

export const StatusDonut = ({ group }: StatusDonutProps) => {
  const Icon = contentStatusIcons[group.key];

  const chartData = [
    {
      key: "published",
      value: group.published,
      fill: contentStatusColors.published,
    },
    {
      key: "unpublished",
      value: group.unpublished,
      fill: contentStatusColors.unpublished,
    },
  ];

  return (
    <div className="rounded-xl bg-background p-4">
      <div className="flex items-center gap-2">
        <Icon className="size-4.5 text-text-secondary" />

        <h3 className="text-sm font-bold text-text-primary">{group.label}</h3>
      </div>

      <div className="relative mx-auto mt-2 size-36">
        <ChartContainer
          config={chartConfig}
          className="size-full [&_.recharts-pie]:outline-none"
        >
          <PieChart>
            <ChartTooltip
              content={<ChartTooltipContent nameKey="key" hideLabel />}
            />

            <Pie
              data={chartData}
              dataKey="value"
              nameKey="key"
              innerRadius={52}
              outerRadius={68}
              startAngle={90}
              endAngle={450}
              strokeWidth={0}
              cornerRadius={"10"}
            >
              {chartData.map((entry) => (
                <Cell key={entry.key} fill={entry.fill} />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold leading-6 text-text-primary">
            {group.total}
          </span>

          <span className="mt-1 text-[11px] text-text-secondary">
            {group.unit}
          </span>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-center gap-5 text-xs text-text-secondary">
        <span className="flex items-center gap-1.5">
          <span
            className="size-2 rounded-full"
            style={{ backgroundColor: contentStatusColors.published }}
          />
          منشورة {group.published}
        </span>

        <span className="flex items-center gap-1.5">
          <span
            className="size-2 rounded-full"
            style={{ backgroundColor: contentStatusColors.unpublished }}
          />
          غير منشورة {group.unpublished}
        </span>
      </div>
    </div>
  );
};
