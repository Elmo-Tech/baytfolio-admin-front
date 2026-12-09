import { TeamFilters } from "./team-filters";
import { TeamTable } from "./team-table";

export const TeamTabContent = () => {
  return (
    <section className="space-y-4 rounded-2xl border border-border bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-text-primary">
            أعضاء الفريق
          </h2>
          <p className="mt-1 text-xs leading-5 text-text-secondary">
            الأعضاء الذين يمكنهم الوصول إلى لوحة تحكم المعرض حسب صلاحيات
            أدوارهم.
          </p>
        </div>
        <span className="rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-text-secondary">
          3 أعضاء · 1 دعوة معلقة
        </span>
      </div>

      <TeamFilters />
      <TeamTable />
    </section>
  );
};
