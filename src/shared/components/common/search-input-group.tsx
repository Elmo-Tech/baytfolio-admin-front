import type { ChangeEventHandler } from "react";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/shared/components/ui";

import { Search } from "lucide-react";

import { cn } from "@/shared/utils/cn";

interface SearchInputGroupProps {
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
  placeholder: string;
  className?: string;
}

export const SearchInputGroup = ({
  value,
  onChange,
  placeholder,
  className,
}: SearchInputGroupProps) => {
  return (
    <InputGroup className={cn("h-11 min-h-11", className)}>
      <InputGroupAddon
        align="inline-start"
        className="px-3 text-text-secondary"
      >
        <Search size={18} aria-hidden="true" />
      </InputGroupAddon>

      <InputGroupInput
        type="search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
    </InputGroup>
  );
};
