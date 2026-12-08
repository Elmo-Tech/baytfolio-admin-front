import { parseAsInteger, parseAsString } from "nuqs";

const urlOptions = { clearOnDefault: false };

export const reviewsListParams = {
  page: parseAsInteger.withDefault(1).withOptions(urlOptions),
  search: parseAsString.withDefault("").withOptions(urlOptions),
  replyStatus: parseAsString.withDefault("all").withOptions(urlOptions),
  rating: parseAsString.withDefault("all").withOptions(urlOptions),
  target: parseAsString.withDefault("all").withOptions(urlOptions),
  review: parseAsInteger.withOptions(urlOptions),
};
