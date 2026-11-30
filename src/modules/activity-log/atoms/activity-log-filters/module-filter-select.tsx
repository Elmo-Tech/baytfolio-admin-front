import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/common";

import {
  allFilterValue,
  activityLogCopy,
} from "../../constants/activity-log.constants";

import type { FilterOption } from "../../utils/activity-log-view";

interface ModuleFilterSelectProps {
  value: string;
  options: FilterOption[];
  onChange: (value: string) => void;
}

export const ModuleFilterSelect = ({
  value,
  options,
  onChange,
}: ModuleFilterSelectProps) => {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger>
        <SelectValue placeholder={activityLogCopy.allModules} />
      </SelectTrigger>

      <SelectContent>
        <SelectItem value={allFilterValue}>
          {activityLogCopy.allModules}
        </SelectItem>

        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
