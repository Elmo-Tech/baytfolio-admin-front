import {
  BtnV2,
  FiltersBox,
  SearchInputGroup,
} from "@/shared/components/common";
import { Badge } from "@/shared/components/ui";
import { FilterSelect } from "../../atoms/rooms/filter-select";

import { ArrowUpDown, RotateCcw } from "lucide-react";

import { useQueryStates } from "nuqs";
import { roomsListParams } from "../../utils/rooms-params";

import { roomFilterOptions } from "../../constants/rooms.constants";

export const RoomsFilters = () => {
  const [params, setParams] = useQueryStates(roomsListParams);
  const { search, category, subcategory, availability, status, sort } = params;

  return (
    <div className="space-y-3">
      <FiltersBox className="grid grid-cols-1 items-center gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <SearchInputGroup
          className="min-w-0 w-full sm:col-span-2 xl:col-span-1"
          value={search}
          onChange={(event) =>
            void setParams({ search: event.target.value, page: 1 })
          }
          placeholder="ابحث باسم الغرفة أو الكود..."
        />
        <FilterSelect
          label="التصنيف:"
          value={category}
          options={roomFilterOptions.category}
          onChange={(value) => void setParams({ category: value, page: 1 })}
        />
        <FilterSelect
          label="التصنيف الفرعي:"
          value={subcategory}
          options={roomFilterOptions.subcategory}
          onChange={(value) => void setParams({ subcategory: value, page: 1 })}
        />
        <FilterSelect
          label="التوفر:"
          value={availability}
          options={roomFilterOptions.availability}
          onChange={(value) => void setParams({ availability: value, page: 1 })}
        />
        <FilterSelect
          label="الحالة:"
          value={status}
          options={roomFilterOptions.status}
          onChange={(value) => void setParams({ status: value, page: 1 })}
        />
      </FiltersBox>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="w-full max-w-56">
          <FilterSelect
            value={sort}
            options={roomFilterOptions.sort}
            onChange={(value) => void setParams({ sort: value, page: 1 })}
            triggerClassName="bg-white"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Badge className="bg-white px-3 py-1.5 text-xs text-text-secondary">
            <ArrowUpDown className="size-3.5" />
            إجمالي النتائج: 23 غرفة
          </Badge>
          <BtnV2
            type="button"
            variant="link"
            className="gap-1.5"
            onClick={() =>
              void setParams({
                search: "",
                category: "all",
                subcategory: "all",
                availability: "all",
                status: "all",
                sort: "recently-updated",
                page: 1,
              })
            }
          >
            <RotateCcw className="size-4" />
            مسح الفلاتر
          </BtnV2>
        </div>
      </div>
    </div>
  );
};
