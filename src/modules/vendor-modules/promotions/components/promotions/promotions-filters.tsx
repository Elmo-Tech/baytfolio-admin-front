import { FiltersBox, SearchInputGroup } from "@/shared/components/common";
import { FilterSelect } from "../../atoms/promotions/filter-select";

import { useQueryStates } from "nuqs";
import { promotionsListParams } from "../../utils/promotions-params";

import { promotionFilterOptions } from "../../constants/promotions.constants";

export const PromotionsFilters = () => {
  const [params, setParams] = useQueryStates(promotionsListParams);
  const { search, status, itemType } = params;

  return (
    <FiltersBox className="grid grid-cols-1 items-center gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <SearchInputGroup
        className="min-w-0 w-full sm:col-span-2 xl:col-span-1"
        value={search}
        onChange={(event) =>
          void setParams({ search: event.target.value, page: 1 })
        }
        placeholder="ابحث باسم العنصر أو طلب الترويج..."
      />
      <FilterSelect
        label="حالة الطلب:"
        value={status}
        options={promotionFilterOptions.status}
        onChange={(value) => void setParams({ status: value, page: 1 })}
      />
      <FilterSelect
        label="نوع العنصر:"
        value={itemType}
        options={promotionFilterOptions.itemType}
        onChange={(value) => void setParams({ itemType: value, page: 1 })}
      />
      <p className="text-xs font-medium text-text-secondary xl:text-end">
        إجمالي النتائج: <span className="font-bold text-text-primary">4</span>{" "}
        طلبات
      </p>
    </FiltersBox>
  );
};
