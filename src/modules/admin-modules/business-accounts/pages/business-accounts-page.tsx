import { BusinessAccountHeader } from "../components/business-account-header";
import { BusinessLimitCard } from "../components/business-limit-card";
import { VendorDashboardPreview } from "../components/vendor-account/vendor-dashboard-preview";

import { useBusinessAccounts } from "../hooks/use-business-accounts";

export const BusinessAccountsPage = () => {
  const { account, adminLimits, vendorLimits } = useBusinessAccounts();

  return (
    <div className="business-accounts-page space-y-4">
      <BusinessAccountHeader account={account} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {adminLimits.map((limit) => (
          <BusinessLimitCard key={limit.key} limit={limit} />
        ))}
      </div>

      <VendorDashboardPreview account={account} limits={vendorLimits} />
    </div>
  );
};
