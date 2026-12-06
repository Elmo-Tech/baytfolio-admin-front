import { useMemo } from "react";

import {
  adminUsageLimits,
  businessAccount,
  vendorUsageLimits,
} from "../data/business-accounts.data";

import { toUsageLimitView } from "../utils/business-accounts-view";

export function useBusinessAccounts() {
  const adminLimits = useMemo(() => adminUsageLimits.map(toUsageLimitView), []);

  const vendorLimits = useMemo(
    () => vendorUsageLimits.map(toUsageLimitView),
    [],
  );

  return {
    account: businessAccount,
    adminLimits,
    vendorLimits,
  };
}
