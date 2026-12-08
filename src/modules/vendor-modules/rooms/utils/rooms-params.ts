import { parseAsInteger, parseAsString, parseAsStringEnum } from "nuqs";

import { createRoomSteps } from "../constants/rooms.constants";

import type { CreateRoomStepKey } from "../types/rooms.types";

const urlOptions = { clearOnDefault: false };

export const roomsListParams = {
  page: parseAsInteger.withDefault(1).withOptions(urlOptions),
  search: parseAsString.withDefault("").withOptions(urlOptions),
  category: parseAsString.withDefault("all").withOptions(urlOptions),
  subcategory: parseAsString.withDefault("all").withOptions(urlOptions),
  availability: parseAsString.withDefault("all").withOptions(urlOptions),
  status: parseAsString.withDefault("all").withOptions(urlOptions),
  sort: parseAsString.withDefault("recently-updated").withOptions(urlOptions),
};

export const createRoomParams = {
  step: parseAsStringEnum<CreateRoomStepKey>(
    createRoomSteps.map((step) => step.value),
  )
    .withDefault("basic")
    .withOptions(urlOptions),
};
