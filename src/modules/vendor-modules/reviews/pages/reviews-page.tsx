import { PagesHeading, SharedPagination } from "@/shared/components/common";
import { ReviewDialog } from "../components/reviews/review-dialog";
import { ReviewsFilters } from "../components/reviews/reviews-filters";
import { ReviewsTable } from "../components/reviews/reviews-table";

import { useReviews } from "../hooks/use-reviews";

export const ReviewsPage = () => {
  const { params, selectedReview, onOpenReview, onCloseReview, onPageChange } =
    useReviews();

  return (
    <div>
      <PagesHeading
        title="التقييمات"
        description="اطلع على تقييمات معرضك والغرف، وتابع ردود المعرض عليها."
      />

      <div className="space-y-4">
        <ReviewsFilters />
        <ReviewsTable onOpenReview={onOpenReview} />
      </div>

      <SharedPagination
        paginationLabel="تقييمات"
        currentPage={params.page}
        totalItems={5}
        pageSize={5}
        onPageChange={onPageChange}
        className="pt-4"
      />

      <ReviewDialog
        key={selectedReview?.id ?? "closed"}
        review={selectedReview}
        onClose={onCloseReview}
      />
    </div>
  );
};
