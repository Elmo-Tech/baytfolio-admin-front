import { PermissionsPanel } from "./permissions/permissions-panel";
import { UsersPanel } from "./users/users-panel";

import { useQueryStates } from "nuqs";
import { usersAndPermissionsParams } from "../utils/users-and-permissions-params";

export const UsersAndPermissionsContent = () => {
  const [{ tab }] = useQueryStates(usersAndPermissionsParams);

  if (tab === "permissions") return <PermissionsPanel />;

  return <UsersPanel />;
};
