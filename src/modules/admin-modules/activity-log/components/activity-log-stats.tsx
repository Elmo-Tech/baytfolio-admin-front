import { StatCardIcon, Progress } from "@/shared/components/ui";

import { statsStyles } from "../constants/activity-log.constants";
import { activityLogStats } from "../data/activity-log-stats.data";

export const ActivityLogStats = () => {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {activityLogStats.map((stat) => (
        <article
          key={stat.key}
          className="flex flex-col justify-between rounded-xl border border-border bg-white p-4 shadow-sm"
        >
          <div className="flex items-start gap-3">
            <StatCardIcon
              icon={stat.icon}
              className={statsStyles[stat.key].iconClassName}
            />

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-medium text-text-secondary">
                  {stat.title}
                </p>

                {stat.badge && (
                  <span
                    className={`rounded-sm px-1.5 py-0.5 text-[10px] font-semibold ${statsStyles[stat.key].badgeClassName ?? ""}`}
                  >
                    {stat.badge}
                  </span>
                )}
              </div>

              {stat.subtitle && (
                <p className="mt-0.5 text-[11px] text-text-secondary">
                  {stat.subtitle}
                </p>
              )}
            </div>
          </div>

          <p className="mt-3 text-3xl font-bold leading-none text-primary">
            {stat.value}
          </p>

          <div className="mt-3 flex items-center justify-between gap-2 text-[11px]">
            <span className="text-text-secondary">{stat.footerStart}</span>

            <span
              className={`font-semibold text-text-secondary ${statsStyles[stat.key].footerEndClassName ?? ""}`}
            >
              {stat.footerEnd}
            </span>
          </div>

          <Progress
            value={stat.progress}
            aria-label={stat.title}
            indicatorClassName={statsStyles[stat.key].progressClassName}
          />
        </article>
      ))}
    </section>
  );
};
