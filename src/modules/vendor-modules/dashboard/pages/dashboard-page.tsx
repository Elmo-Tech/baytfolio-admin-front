import { Link } from "react-router";

import { BtnV2, PagesHeading } from "@/shared/components/common";
import { ActiveCampaignsCard } from "../components/active-campaigns-card";
import { ContentStatusCard } from "../components/content-status-card";
import { DashboardStats } from "../components/dashboard-stats";
import { LatestReviewsCard } from "../components/latest-reviews-card";
import { UsageLimitsCard } from "../components/usage-limits-card";

import { Layers, Plus } from "lucide-react";

export const DashboardPage = () => {
  return (
    <div className="dashboard-page">
      <PagesHeading
        title="نظرة عامة"
        description="ملخص سريع لحالة محتوى معرضك وأهم مؤشرات نشاطك على BaytFolio."
      >
        <div className="flex items-center gap-3">
          <BtnV2 variant="white" asChild>
            <Link to="/vendor/packages/create">
              <Layers />
              إضافة باقة
            </Link>
          </BtnV2>

          <BtnV2 asChild>
            <Link to="/vendor/rooms/create">
              <Plus />
              إضافة غرفة
            </Link>
          </BtnV2>
        </div>
      </PagesHeading>

      <div className="flex flex-col gap-4">
        <DashboardStats />

        <div className="grid gap-4 grid-cols-1 xl:grid-cols-3">
          <div className="col-span-1 xl:col-span-2">
            <ContentStatusCard />
          </div>

          <UsageLimitsCard />
        </div>

        <ActiveCampaignsCard />

        <LatestReviewsCard />
      </div>
    </div>
  );
};
