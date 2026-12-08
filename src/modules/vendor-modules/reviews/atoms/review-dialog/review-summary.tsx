import { RatingStars } from "../reviews/rating-stars";
import { TargetChip } from "../reviews/review-badges";

import type { ReviewItem } from "../../types/reviews.types";

interface ReviewSummaryProps {
  review: ReviewItem;
}

export const ReviewSummary = ({ review }: ReviewSummaryProps) => {
  const targetLabel =
    review.targetType === "showroom"
      ? `معرض ${review.targetName}`
      : review.targetName;

  return (
    <div className="space-y-3 rounded-xl border border-border-divider bg-white p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-background text-sm font-bold text-text-secondary">
            {review.initials}
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-bold text-text-primary">{review.customer}</p>
              <TargetChip targetType={review.targetType} />
              <p className="text-sm text-text-secondary">{targetLabel}</p>
            </div>
            <div className="mt-1.5">
              <RatingStars rating={review.rating} />
            </div>
          </div>
        </div>

        <span className="shrink-0 text-xs text-text-secondary">
          {review.date}
        </span>
      </div>

      <p className="text-sm leading-6 text-text-secondary">{review.fullText}</p>
    </div>
  );
};
