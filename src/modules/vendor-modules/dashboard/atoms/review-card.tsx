import { Link } from "react-router";

import { BtnV2 } from "@/shared/components/common";

import { CheckCircle2, Clock3, Reply, Star } from "lucide-react";

import type { DashboardReview } from "../data/reviews.data";

interface ReviewCardProps {
  review: DashboardReview;
}

export const ReviewCard = ({ review }: ReviewCardProps) => {
  return (
    <div className="flex flex-col rounded-xl bg-background p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="text-[15px] font-bold text-text-primary">
          {review.product}
        </h3>

        <span className="flex shrink-0 items-center gap-0.5">
          {Array.from({ length: review.rating }).map((_, index) => (
            <Star key={index} className="size-3.5 fill-accent text-accent" />
          ))}
        </span>
      </div>

      <span className="mt-2 text-[11px] text-text-secondary">
        {review.timeAgo}
      </span>

      <p className="mt-2 text-sm leading-6 text-text-secondary">
        "{review.text}"
      </p>

      {review.reply && (
        <div className="mt-3 rounded-lg border border-border-divider bg-card p-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold text-text-primary">
              <Reply className="size-3.5" />
              رد المعرض
            </span>

            <span className="text-[11px] text-text-secondary">
              {review.reply.timeAgo}
            </span>
          </div>

          <p className="mt-1.5 text-[13px] leading-5 text-text-secondary">
            {review.reply.text}
          </p>
        </div>
      )}

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
        <span className="text-xs text-text-secondary">
          العميل: {review.customer}
        </span>

        {review.reply ? (
          <span className="flex items-center gap-1 text-xs font-semibold text-success">
            <CheckCircle2 className="size-4" />
            تم الرد
          </span>
        ) : (
          <span className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-xs font-semibold text-badge-warning-fg">
              <Clock3 className="size-4" />
              بانتظار ردك
            </span>

            <BtnV2 asChild size="sm" className="rounded-sm">
              <Link to="/vendor/reviews?review=2">
                <Reply className="size-3.5" />
                الرد
              </Link>
            </BtnV2>
          </span>
        )}
      </div>
    </div>
  );
};
