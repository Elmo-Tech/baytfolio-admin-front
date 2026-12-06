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

interface AdminFilterSelectProps {
  value: string;
  options: FilterOption[];
  onChange: (value: string) => void;
}

export const AdminFilterSelect = ({
  value,
  options,
  onChange,
}: AdminFilterSelectProps) => {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger>
        <SelectValue placeholder={activityLogCopy.allAdmins} />
      </SelectTrigger>

      <SelectContent>
        <SelectItem value={allFilterValue}>
          {activityLogCopy.allAdmins}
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
