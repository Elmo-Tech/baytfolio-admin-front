import { VerificationHistoryCard } from "./verification-history-card";
import { VerificationStatusCard } from "./verification-status-card";

import { verificationStatus } from "../../data/verification.data";

export const ShowroomVerification = () => {
  return (
    <div className="flex flex-col gap-4">
      <VerificationStatusCard />

      <VerificationHistoryCard status={verificationStatus} />
    </div>
  );
};
