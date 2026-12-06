import { Link } from "react-router";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui";
import { CampaignCard } from "../atoms/campaign-card";

import { ChevronLeft } from "lucide-react";

import { activeCampaigns } from "../data/campaigns.data";

export const ActiveCampaignsCard = () => {
  return (
    <Card className="gap-0 rounded-xl border-border-subtle shadow-none">
      <CardHeader className="flex flex-wrap flex-row items-start justify-between gap-3">
        <div>
          <CardTitle className="flex items-center gap-2 text-base font-bold text-text-primary">
            الحملات الترويجية النشطة
            <span className="size-2 rounded-full bg-success" />
          </CardTitle>

          <CardDescription className="mt-1 text-xs text-text-secondary">
            الحملات المعتمدة والجارية حاليًا
          </CardDescription>
        </div>

        <Link
          to="/vendor/promotions"
          className="flex shrink-0 items-center gap-1 text-[13px] font-semibold text-primary hover:underline"
        >
          عرض كل الحملات
          <ChevronLeft className="size-4" />
        </Link>
      </CardHeader>

      <CardContent className="grid gap-4 px-5 pb-5 pt-4 lg:grid-cols-2">
        {activeCampaigns.map((campaign) => (
          <CampaignCard key={campaign.id} campaign={campaign} />
        ))}
      </CardContent>
    </Card>
  );
};
