import { parseAsInteger, parseAsString, parseAsStringEnum } from "nuqs";

import type { PromotionItemType } from "../types/promotions.types";

const urlOptions = { clearOnDefault: false };

export const promotionsListParams = {
  page: parseAsInteger.withDefault(1).withOptions(urlOptions),
  search: parseAsString.withDefault("").withOptions(urlOptions),
  status: parseAsString.withDefault("all").withOptions(urlOptions),
  itemType: parseAsString.withDefault("all").withOptions(urlOptions),
  create: parseAsStringEnum<PromotionItemType>(["room", "package"]).withOptions(
    urlOptions,
  ),
  request: parseAsInteger.withOptions(urlOptions),
};
