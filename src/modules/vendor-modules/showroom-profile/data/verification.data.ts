import type { VerificationStatus } from "../types/showroom-profile.types";

/**
 * Simulation switch for the verification tab.
 * Change this value to preview each verification state:
 * "unverified" | "under-review" | "verified"
 */
export const verificationStatus: VerificationStatus = "unverified";

export const verificationMonthlyPrice = 1500;

export interface VerificationPlan {
  key: string;
  months: number | null;
  label: string;
  caption: string;
  price: number | null;
  badge?: string;
}

export const verificationPlans: VerificationPlan[] = [
  {
    key: "one-month",
    months: 1,
    label: "شهر واحد",
    caption: "1 شهر تجريبي أو دوري",
    price: 1500,
  },
  {
    key: "three-months",
    months: 3,
    label: "3 شهور",
    caption: "3 أشهر ربع سنوية",
    price: 4500,
  },
  {
    key: "full-year",
    months: 12,
    label: "سنة كاملة",
    caption: "12 شهرًا سنويًا",
    price: 18000,
    badge: "الأكثر فائدة",
  },
  {
    key: "custom",
    months: null,
    label: "مخصص",
    caption: "اختر عدد الشهور",
    price: null,
  },
];

export const verificationRequest = {
  submittedDate: "7 أكتوبر 2026",
  submittedDateShort: "07/10/2026",
  securityId: "VF-9042",
};

export const verificationActive = {
  startDate: "1 أكتوبر 2026",
  endDate: "31 أكتوبر 2026",
  paidAmount: 1500,
};

export interface VerificationHistoryRecord {
  id: number;
  period: string;
  amount: number;
  statusLabel: string;
}

export const verificationHistory: VerificationHistoryRecord[] = [
  {
    id: 1,
    period: "1 سبتمبر 2026 — 30 سبتمبر 2026",
    amount: 1500,
    statusLabel: "منتهي",
  },
  {
    id: 2,
    period: "1 أغسطس 2026 — 31 أغسطس 2026",
    amount: 1500,
    statusLabel: "منتهي",
  },
  {
    id: 3,
    period: "1 يوليو 2026 — 31 يوليو 2026",
    amount: 1500,
    statusLabel: "منتهي",
  },
];

export const verificationHistoryTotal = 4500;
