import { FilterSelect } from "../packages/filter-select";

import { Controller, type Control } from "react-hook-form";

import { packageRoomCategoryOptions } from "../../constants/packages.constants";
import type { AddPackageRoomsValues } from "../../schemas/add-package-rooms.schema";

interface CategoryFieldProps {
  control: Control<AddPackageRoomsValues>;
}

export const CategoryField = ({ control }: CategoryFieldProps) => (
  <Controller
    control={control}
    name="category"
    render={({ field }) => (
      <FilterSelect
        label="التصنيف:"
        value={field.value}
        options={packageRoomCategoryOptions}
        onChange={field.onChange}
      />
    )}
  />
);
