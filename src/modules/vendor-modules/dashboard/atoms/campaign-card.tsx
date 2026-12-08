import { Link } from "react-router";
import { BtnV2 } from "@/shared/components/common";

import { Calendar, ExternalLink, Hourglass } from "lucide-react";

import type { DashboardCampaign } from "../data/campaigns.data";

interface CampaignCardProps {
  campaign: DashboardCampaign;
}

export const CampaignCard = ({ campaign }: CampaignCardProps) => {
  return (
    <div className="rounded-xl bg-background p-4">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-[15px] font-bold text-text-primary">
          {campaign.name}
        </h3>

        <span className="shrink-0 rounded-full bg-success/10 px-2.5 py-0.5 text-[11px] font-semibold text-success">
          {campaign.statusLabel}
        </span>
      </div>

      <p className="mt-2 flex items-center gap-1.5 text-xs text-text-secondary">
        <Calendar className="size-3.5" />
        {campaign.startDate} — {campaign.endDate}
      </p>

      <div className="mt-3 flex items-end justify-between rounded-lg bg-card px-4 py-3">
        <div>
          <span className="text-xl font-bold leading-6 text-text-primary">
            {campaign.views.toLocaleString("en-US")}
          </span>

          <p className="mt-0.5 text-[11px] text-text-secondary">
            مشاهدات ترويجية
          </p>
        </div>

        <span className="flex items-center gap-1 text-xs font-semibold text-badge-warning-fg">
          <Hourglass className="size-3.5" />
          متبقي {campaign.remainingDays} يوم
        </span>
      </div>

      <BtnV2 asChild variant="white" size="sm" className="mt-3 rounded-md">
        <Link to={`/vendor/promotions?request=${campaign.id}`}>
          عرض الحملة
          <ExternalLink className="size-3.5" />
        </Link>
      </BtnV2>
    </div>
  );
};
