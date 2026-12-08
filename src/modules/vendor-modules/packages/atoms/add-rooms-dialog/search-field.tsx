import { SearchInputGroup } from "@/shared/components/common";
import { Controller, type Control } from "react-hook-form";
import type { AddPackageRoomsValues } from "../../schemas/add-package-rooms.schema";

interface SearchFieldProps {
  control: Control<AddPackageRoomsValues>;
}

export const SearchField = ({ control }: SearchFieldProps) => (
  <Controller
    control={control}
    name="search"
    render={({ field }) => (
      <SearchInputGroup
        value={field.value}
        onChange={field.onChange}
        placeholder="ابحث باسم الغرفة أو الكود"
      />
    )}
  />
);
