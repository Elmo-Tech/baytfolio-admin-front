import { parseAsInteger, parseAsString, parseAsStringEnum } from "nuqs";

import { usersAndPermissionsTabValues } from "../constants/users-and-permissions-tabs.constants";

const urlOptions = { clearOnDefault: false };

export const usersAndPermissionsParams = {
  tab: parseAsStringEnum([...usersAndPermissionsTabValues])
    .withDefault("users")
    .withOptions(urlOptions),
  search: parseAsString.withDefault("").withOptions(urlOptions),
  role: parseAsString.withDefault("all").withOptions(urlOptions),
  status: parseAsString.withDefault("all").withOptions(urlOptions),
  page: parseAsInteger.withDefault(1).withOptions(urlOptions),
};
