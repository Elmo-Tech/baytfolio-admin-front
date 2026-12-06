import { Tabs, TabsList, TabsTrigger } from "@/shared/components/ui";
import { TabCount } from "@/shared/components/common";

import { useQueryStates } from "nuqs";
import { usersAndPermissionsParams } from "../utils/users-and-permissions-params";

import { usersAndPermissionsTabs } from "../constants/users-and-permissions-tabs.constants";

export const UsersAndPermissionsTabs = () => {
  const [{ tab }, setParams] = useQueryStates(usersAndPermissionsParams);

  return (
    <Tabs value={tab} className="pb-5">
      <TabsList className="sm:grid-cols-2">
        {usersAndPermissionsTabs.map(({ value, label, count, icon: Icon }) => (
          <TabsTrigger
            key={value}
            value={value}
            className="justify-center gap-2"
            onClick={() => {
              setParams({
                tab: value,
                page: 1,
                search: "",
                role: "all",
                status: "all",
              });
            }}
          >
            <Icon className="size-4" />
            {label}
            <TabCount count={count} />
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
};
