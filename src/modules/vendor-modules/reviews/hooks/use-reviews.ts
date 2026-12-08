import { useQueryStates } from "nuqs";

import { reviewsList } from "../data/reviews.data";
import { reviewsListParams } from "../utils/reviews-params";

export const useReviews = () => {
  const [params, setParams] = useQueryStates(reviewsListParams);

  const selectedReview =
    reviewsList.find((review) => review.id === params.review) ?? null;

  const onOpenReview = (reviewId: number) => {
    void setParams({ review: reviewId });
  };

  const onCloseReview = () => {
    void setParams({ review: null });
  };

  const onPageChange = (page: number) => {
    void setParams({ page });
  };

  return {
    params,
    selectedReview,
    onOpenReview,
    onCloseReview,
    onPageChange,
  };
};
