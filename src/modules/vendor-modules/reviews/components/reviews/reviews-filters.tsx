import { FiltersBox, SearchInputGroup } from "@/shared/components/common";
import { FilterSelect } from "../../atoms/reviews/filter-select";

import { useQueryStates } from "nuqs";
import { reviewsListParams } from "../../utils/reviews-params";

import { reviewFilterOptions } from "../../constants/reviews.constants";

export const ReviewsFilters = () => {
  const [params, setParams] = useQueryStates(reviewsListParams);
  const { search, replyStatus, rating, target } = params;

  return (
    <div className="space-y-3">
      <FiltersBox className="grid grid-cols-1 items-center gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <SearchInputGroup
          className="min-w-0 w-full sm:col-span-2"
          value={search}
          onChange={(event) =>
            void setParams({ search: event.target.value, page: 1 })
          }
          placeholder="ابحث في التقييمات أو باسم العميل أو الغرفة..."
        />
        <FilterSelect
          label="حالة الرد:"
          value={replyStatus}
          options={reviewFilterOptions.replyStatus}
          onChange={(value) => void setParams({ replyStatus: value, page: 1 })}
        />
        <FilterSelect
          value={rating}
          options={reviewFilterOptions.rating}
          onChange={(value) => void setParams({ rating: value, page: 1 })}
        />
        <FilterSelect
          label="يخص:"
          value={target}
          options={reviewFilterOptions.target}
          onChange={(value) => void setParams({ target: value, page: 1 })}
        />
      </FiltersBox>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-medium text-text-secondary">
          إجمالي النتائج: <span className="font-bold text-text-primary">5</span>{" "}
          تقييمات
        </p>
        <p className="text-xs font-medium text-text-secondary">
          مرتب حسب تاريخ التقييم (الأحدث)
        </p>
      </div>
    </div>
  );
};
