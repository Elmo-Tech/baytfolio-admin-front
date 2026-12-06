import type { LucideIcon } from "lucide-react";

export type UsageLimitKey = "storage" | "team" | "packages" | "rooms";

export type UsageLimitTone = "amber" | "navy" | "blue" | "green";

export type UsageAudience = "admin" | "vendor";

export interface BusinessAccountPlan {
  name: string;
  nameEn: string;
  previewNameEn: string;
  validUntil: string;
  renewal: string;
}

export interface BusinessAccount {
  id: string;
  reference: string;
  name: string;
  avatarLetter: string;
  status: "active";
  verified: boolean;
  plan: BusinessAccountPlan;
}

export interface UsageLimitData {
  key: UsageLimitKey;
  title: string;
  used: number;
  total: number;
  unit?: string;
  decimals?: number;
  remaining: string;
}

export interface LimitToneStyle {
  bar: string;
  icon: string;
}

export interface UsageLimitView extends UsageLimitData {
  percentage: number;
  displayValue: string;
  consumptionLabel: string;
  icon: LucideIcon;
  toneStyle: LimitToneStyle;
}
