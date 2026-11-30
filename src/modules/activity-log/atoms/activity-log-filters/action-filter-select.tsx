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

interface ActionFilterSelectProps {
  value: string;
  options: FilterOption[];
  onChange: (value: string) => void;
}

export const ActionFilterSelect = ({
  value,
  options,
  onChange,
}: ActionFilterSelectProps) => {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger>
        <SelectValue placeholder={activityLogCopy.allActions} />
      </SelectTrigger>

      <SelectContent>
        <SelectItem value={allFilterValue}>
          {activityLogCopy.allActions}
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
