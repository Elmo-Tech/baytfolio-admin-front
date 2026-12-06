import { dashboardStats } from "../data/dashboard-stats.data";
import { StatCard } from "../atoms/stat-card";

export const DashboardStats = () => {
  return (
    <section className="grid gap-4 min-[500px]:grid-cols-2 xl:grid-cols-4">
      {dashboardStats.map((stat) => (
        <StatCard key={stat.key} stat={stat} />
      ))}
    </section>
  );
};
