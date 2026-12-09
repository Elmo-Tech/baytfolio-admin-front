import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/common";

import type { SelectOption } from "../../types/team-and-permissions.types";

interface FilterSelectProps {
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
}

export const FilterSelect = ({
  value,
  options,
  onChange,
}: FilterSelectProps) => {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-full sm:w-40">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
