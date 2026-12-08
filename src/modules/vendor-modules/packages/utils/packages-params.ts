import { parseAsInteger, parseAsString, parseAsStringEnum } from "nuqs";

import { createPackageSteps } from "../constants/packages.constants";

import type { CreatePackageStepKey } from "../types/packages.types";

const urlOptions = { clearOnDefault: false };

export const packagesListParams = {
  page: parseAsInteger.withDefault(1).withOptions(urlOptions),
  search: parseAsString.withDefault("").withOptions(urlOptions),
  status: parseAsString.withDefault("all").withOptions(urlOptions),
  sort: parseAsString.withDefault("recently-updated").withOptions(urlOptions),
};

export const createPackageParams = {
  step: parseAsStringEnum<CreatePackageStepKey>(
    createPackageSteps.map((step) => step.value),
  )
    .withDefault("basic")
    .withOptions(urlOptions),
};
