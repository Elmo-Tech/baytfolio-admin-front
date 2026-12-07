import { UnderReviewStatus } from "./under-review-status";
import { UnverifiedStatus } from "./unverified-status";
import { VerifiedStatus } from "./verified-status";

import { verificationStatus } from "../../data/verification.data";

export const VerificationStatusCard = () => {
  if (verificationStatus === "under-review") {
    return <UnderReviewStatus />;
  }

  if (verificationStatus === "verified") {
    return <VerifiedStatus />;
  }

  return <UnverifiedStatus />;
};
