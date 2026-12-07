import type { VerificationStatus } from "../types/showroom-profile.types";

export const verificationStatusPresentation: Record<
  VerificationStatus,
  { label: string; badgeClassName: string }
> = {
  unverified: {
    label: "غير موثق",
    badgeClassName: "bg-muted text-text-secondary",
  },
  "under-review": {
    label: "قيد المراجعة",
    badgeClassName: "bg-badge-warning-bg text-badge-warning-fg",
  },
  verified: {
    label: "موثق",
    badgeClassName: "bg-success/10 text-success",
  },
};
