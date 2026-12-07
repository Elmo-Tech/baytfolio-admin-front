import { parseAsStringEnum } from "nuqs";

import { showroomTabs } from "../constants/showroom-profile.constants";

import type { ShowroomTabKey } from "../types/showroom-profile.types";

const urlOptions = { clearOnDefault: false };

export const showroomProfileParams = {
  tab: parseAsStringEnum<ShowroomTabKey>(showroomTabs.map((tab) => tab.value))
    .withDefault("identity")
    .withOptions(urlOptions),
};
