import {
  BtnV2,
  FiltersBox,
  SearchInputGroup,
} from "@/shared/components/common";
import { ActionFilterSelect } from "../atoms/activity-log-filters/action-filter-select";
import { AdminFilterSelect } from "../atoms/activity-log-filters/admin-filter-select";
import { DateFilterInput } from "../atoms/activity-log-filters/date-filter-input";
import { ModuleFilterSelect } from "../atoms/activity-log-filters/module-filter-select";

import { RotateCcw } from "lucide-react";

import { activityLogCopy } from "../constants/activity-log.constants";

import type { FilterOption } from "../utils/activity-log-view";

interface ActivityLogFiltersProps {
  search: string;
  module: string;
  action: string;
  admin: string;
  moduleOptions: FilterOption[];
  actionOptions: FilterOption[];
  adminOptions: FilterOption[];
  onSearchChange: (value: string) => void;
  onModuleChange: (value: string) => void;
  onActionChange: (value: string) => void;
  onAdminChange: (value: string) => void;
  onResetFilters: () => void;
}

export const ActivityLogFilters = ({
  search,
  module,
  action,
  admin,
  moduleOptions,
  actionOptions,
  adminOptions,
  onSearchChange,
  onModuleChange,
  onActionChange,
  onAdminChange,
  onResetFilters,
}: ActivityLogFiltersProps) => {
  return (
    <FiltersBox className="grid grid-cols-1 items-center gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <SearchInputGroup
        className="min-w-0 w-full"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder={activityLogCopy.searchPlaceholder}
      />

      <ModuleFilterSelect
        value={module}
        options={moduleOptions}
        onChange={onModuleChange}
      />

      <ActionFilterSelect
        value={action}
        options={actionOptions}
        onChange={onActionChange}
      />

      <AdminFilterSelect
        value={admin}
        options={adminOptions}
        onChange={onAdminChange}
      />

      <DateFilterInput />

      <BtnV2
        type="button"
        variant="outline"
        size="icon"
        onClick={onResetFilters}
        aria-label={activityLogCopy.resetFilters}
        title={activityLogCopy.resetFilters}
        className="rounded-full"
      >
        <RotateCcw className="size-4" />
      </BtnV2>
    </FiltersBox>
  );
};
