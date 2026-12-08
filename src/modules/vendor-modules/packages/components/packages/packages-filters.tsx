import { FiltersBox, SearchInputGroup } from "@/shared/components/common";
import { FilterSelect } from "../../atoms/packages/filter-select";

import { useQueryStates } from "nuqs";
import { packagesListParams } from "../../utils/packages-params";

import { packageFilterOptions } from "../../constants/packages.constants";

export const PackagesFilters = () => {
  const [params, setParams] = useQueryStates(packagesListParams);
  const { search, status, sort } = params;

  return (
    <div className="space-y-3">
      <FiltersBox className="grid grid-cols-1 items-center gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <SearchInputGroup
          className="min-w-0 w-full sm:col-span-2"
          value={search}
          onChange={(event) =>
            void setParams({ search: event.target.value, page: 1 })
          }
          placeholder="ابحث باسم الباقة أو الكود"
        />
        <FilterSelect
          label="الحالة:"
          value={status}
          options={packageFilterOptions.status}
          onChange={(value) => void setParams({ status: value, page: 1 })}
        />
        <FilterSelect
          value={sort}
          options={packageFilterOptions.sort}
          onChange={(value) => void setParams({ sort: value, page: 1 })}
        />
      </FiltersBox>

      <p className="text-xs font-medium text-text-secondary">
        إجمالي النتائج: <span className="font-bold text-text-primary">8</span>{" "}
        باقات
      </p>
    </div>
  );
};
