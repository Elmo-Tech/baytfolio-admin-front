import { BtnV2, TableCell, TableRow } from "@/shared/components/common";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/components/ui";
import { RatingStars } from "../../atoms/reviews/rating-stars";
import {
  ReplyStatusBadge,
  TargetChip,
} from "../../atoms/reviews/review-badges";

import { MoreVertical } from "lucide-react";

import type { ReviewItem } from "../../types/reviews.types";

interface ReviewsTableRowProps {
  review: ReviewItem;
  onOpenReview: (reviewId: number) => void;
}

export const ReviewsTableRow = ({
  review,
  onOpenReview,
}: ReviewsTableRowProps) => {
  return (
    <TableRow>
      <TableCell className="min-w-72 whitespace-normal">
        <div className="space-y-1.5">
          <RatingStars rating={review.rating} />
          <p className="text-sm leading-6 text-text-secondary">{review.text}</p>
          {review.reply && (
            <p className="text-xs leading-5 text-text-secondary">
              <span className="font-bold text-text-primary">رد المعرض:</span>{" "}
              {review.reply}
            </p>
          )}
        </div>
      </TableCell>

      <TableCell className="min-w-40 whitespace-normal">
        <div className="space-y-1.5">
          <TargetChip targetType={review.targetType} />
          <p className="font-medium text-text-primary">{review.targetName}</p>
        </div>
      </TableCell>

      <TableCell className="text-text-secondary">{review.customer}</TableCell>

      <TableCell>
        <ReplyStatusBadge status={review.replyStatus} />
      </TableCell>

      <TableCell className="text-text-secondary">{review.date}</TableCell>

      <TableCell>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <BtnV2
              type="button"
              variant="none"
              aria-label={`إجراءات تقييم ${review.customer}`}
              className="size-9! rounded-lg text-text-secondary hover:bg-background"
            >
              <MoreVertical className="size-5" />
            </BtnV2>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => onOpenReview(review.id)}>
              عرض التفاصيل
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => onOpenReview(review.id)}>
              {review.replyStatus === "replied" ? "تعديل الرد" : "الرد"}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
};
