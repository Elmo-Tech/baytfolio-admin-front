import {
  FiltersBox,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SearchInputGroup,
} from "@/shared/components/common";

import { useQueryStates } from "nuqs";
import { usersAndPermissionsParams } from "../../utils/users-and-permissions-params";

import {
  teamUserRoleOptions,
  teamUserStatusOptions,
} from "../../constants/users-and-permissions.constants";

export const UsersPanelFilters = () => {
  const [{ search, role, status }, setParams] = useQueryStates(
    usersAndPermissionsParams,
  );

  return (
    <FiltersBox className="flex flex-col gap-3 md:flex-row md:items-center">
      <SearchInputGroup
        className="min-w-0 flex-1"
        value={search}
        onChange={(event) => setParams({ search: event.target.value, page: 1 })}
        placeholder="ابحث باسم الغرفة أو الباقة أو المعرض..."
      />

      <Select
        value={role}
        onValueChange={(value) => setParams({ role: value, page: 1 })}
      >
        <SelectTrigger
          className=""
          aria-label="تصفية حسب الدور"
          selectLabel="الأدوار: "
        >
          <SelectValue placeholder="كل الأدوار الإدارية" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="all">كل الأدوار الإدارية</SelectItem>
          {teamUserRoleOptions.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={status}
        onValueChange={(value) => setParams({ status: value, page: 1 })}
      >
        <SelectTrigger aria-label="تصفية حسب الحالة" selectLabel="الحالات: ">
          <SelectValue placeholder="كل الحالات" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="all">كل الحالات</SelectItem>
          {teamUserStatusOptions.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </FiltersBox>
  );
};
