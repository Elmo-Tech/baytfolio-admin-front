import { parseAsInteger, parseAsString } from "nuqs";

import { allFilterValue } from "../constants/activity-log.constants";

const urlOptions = { clearOnDefault: false };

export const activityLogParams = {
  page: parseAsInteger.withDefault(1).withOptions(urlOptions),
  search: parseAsString.withDefault(""),
  module: parseAsString.withDefault(allFilterValue),
  action: parseAsString.withDefault(allFilterValue),
  admin: parseAsString.withDefault(allFilterValue),
};
