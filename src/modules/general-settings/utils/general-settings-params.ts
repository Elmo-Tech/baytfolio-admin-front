import { parseAsStringEnum } from "nuqs";

import { generalSettingsTabs } from "../constants/general-settings.constants";

import type { GeneralSettingsTabKey } from "../types/general-settings.types";

const urlOptions = { clearOnDefault: false };

export const generalSettingsParams = {
  tab: parseAsStringEnum<GeneralSettingsTabKey>(
    generalSettingsTabs.map((tab) => tab.value),
  )
    .withDefault("platform")
    .withOptions(urlOptions),
};
