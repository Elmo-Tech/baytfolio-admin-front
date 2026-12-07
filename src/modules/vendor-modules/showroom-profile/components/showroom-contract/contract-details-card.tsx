import { SectionCard } from "../../atoms/section-card";

import { FileText } from "lucide-react";

import { contractData, contractStats } from "../../data/contract.data";

export const ContractDetailsCard = () => {
  return (
    <SectionCard
      icon={FileText}
      title="بيانات العقد"
      description="تفاصيل وبيانات العقد التجاري الساري مع منصة BaytFolio."
      badge={contractData.stateLabel}
      badgeClassName="bg-success/10 text-success"
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {contractStats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.key}
              className="rounded-xl bg-background p-4 text-center"
            >
              <span className="flex items-center justify-center gap-1.5 text-xs text-text-secondary">
                <Icon className="size-3.5" />
                {stat.label}
              </span>

              <p className="mt-2 text-lg font-bold text-text-primary">
                {stat.value}
              </p>

              {stat.caption && (
                <p className="mt-1 text-[11px] text-text-secondary">
                  {stat.caption}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
};
