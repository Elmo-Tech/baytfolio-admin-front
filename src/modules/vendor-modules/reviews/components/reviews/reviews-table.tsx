import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/common";
import { ReviewsTableRow } from "./reviews-table-row";

import { ArrowDown } from "lucide-react";

import { reviewsList } from "../../data/reviews.data";

interface ReviewsTableProps {
  onOpenReview: (reviewId: number) => void;
}

export const ReviewsTable = ({ onOpenReview }: ReviewsTableProps) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>التقييم والرد</TableHead>
          <TableHead>يخص</TableHead>
          <TableHead>العميل</TableHead>
          <TableHead>حالة الرد</TableHead>
          <TableHead>
            <span className="flex items-center gap-1">
              تاريخ التقييم
              <ArrowDown className="size-3.5" />
            </span>
          </TableHead>
          <TableHead>الإجراءات</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {reviewsList.map((review) => (
          <ReviewsTableRow
            key={review.id}
            review={review}
            onOpenReview={onOpenReview}
          />
        ))}
      </TableBody>
    </Table>
  );
};
