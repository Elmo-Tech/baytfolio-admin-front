import { ContractDetailsCard } from "./contract-details-card";
import { ContractUsageCard } from "./contract-usage-card";

export const ShowroomContract = () => {
  return (
    <div className="flex flex-col gap-4">
      <ContractDetailsCard />

      <ContractUsageCard />
    </div>
  );
};
