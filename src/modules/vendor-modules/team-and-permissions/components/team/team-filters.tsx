import { SearchInputGroup } from "@/shared/components/common";
import { FilterSelect } from "../../atoms/team/filter-select";

import { useQueryStates } from "nuqs";
import { teamAndPermissionsParams } from "../../utils/team-and-permissions-params";

import { memberFilterOptions } from "../../constants/team-and-permissions.constants";

export const TeamFilters = () => {
  const [params, setParams] = useQueryStates(teamAndPermissionsParams);
  const { search, roleFilter, status } = params;

  return (
    <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-[1fr_auto_auto]">
      <SearchInputGroup
        className="min-w-0 w-full"
        value={search}
        onChange={(event) =>
          void setParams({ search: event.target.value, page: 1 })
        }
        placeholder="ابحث بالاسم أو البريد الإلكتروني..."
      />
      <FilterSelect
        value={roleFilter}
        options={memberFilterOptions.role}
        onChange={(value) => void setParams({ roleFilter: value, page: 1 })}
      />
      <FilterSelect
        value={status}
        options={memberFilterOptions.status}
        onChange={(value) => void setParams({ status: value, page: 1 })}
      />
    </div>
  );
};
