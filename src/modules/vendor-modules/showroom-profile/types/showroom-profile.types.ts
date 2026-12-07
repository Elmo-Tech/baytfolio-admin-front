export type ShowroomTabKey = "identity" | "contract" | "verification";

export interface ShowroomIdentityValues {
  showroomName: string;
  activityType: string;
  about: string;
  phone: string;
  whatsapp: string;
}

export type VerificationStatus = "unverified" | "under-review" | "verified";
