import { parseAsInteger, parseAsString, parseAsStringEnum } from "nuqs";

import type {
  RoleId,
  TeamDialog,
  TeamTab,
} from "../types/team-and-permissions.types";

const urlOptions = { clearOnDefault: false };

export const teamAndPermissionsParams = {
  tab: parseAsStringEnum<TeamTab>(["team", "roles"])
    .withDefault("team")
    .withOptions(urlOptions),
  page: parseAsInteger.withDefault(1).withOptions(urlOptions),
  search: parseAsString.withDefault("").withOptions(urlOptions),
  roleFilter: parseAsString.withDefault("all").withOptions(urlOptions),
  status: parseAsString.withDefault("all").withOptions(urlOptions),
  dialog: parseAsStringEnum<TeamDialog>([
    "add-member",
    "create-role",
  ]).withOptions(urlOptions),
  role: parseAsStringEnum<RoleId>([
    "owner",
    "manager",
    "content-editor",
    "reviews-manager",
  ])
    .withDefault("owner")
    .withOptions(urlOptions),
};
