import { Link } from "react-router";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui";
import { ReviewCard } from "../atoms/review-card";

import { ChevronLeft, Star } from "lucide-react";

import { latestReviews, reviewsSummary } from "../data/reviews.data";

export const LatestReviewsCard = () => {
  return (
    <Card className="gap-0 rounded-xl border-border-subtle shadow-none">
      <CardHeader className="flex flex-wrap flex-row items-start justify-between gap-3">
        <div>
          <CardTitle className="text-base font-bold text-text-primary">
            آخر التقييمات
          </CardTitle>

          <CardDescription className="mt-1 text-xs text-text-secondary">
            مراجعات وتفاعلات العملاء
          </CardDescription>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-1.5 rounded-full bg-background px-3 py-1.5 text-xs text-text-secondary">
            <Star className="size-4 fill-accent text-accent" />
            <span className="font-bold text-text-primary">
              {reviewsSummary.average}
            </span>
            متوسط التقييم ({reviewsSummary.count} تقييم)
          </span>

          <Link
            to="/vendor/reviews"
            className="flex items-center gap-1 text-[13px] font-semibold text-primary hover:underline"
          >
            عرض كل التقييمات
            <ChevronLeft className="size-4" />
          </Link>
        </div>
      </CardHeader>

      <CardContent className="grid gap-4 px-5 pb-5 pt-4 lg:grid-cols-2">
        {latestReviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </CardContent>
    </Card>
  );
};
