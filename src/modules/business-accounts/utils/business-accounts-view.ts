import {
  businessAccountsCopy,
  limitIcons,
  limitToneByKey,
  limitToneStyles,
} from "../constants/business-accounts.constants";

import type {
  UsageLimitData,
  UsageLimitView,
} from "../types/business-accounts.types";

export function getAccountInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => Array.from(word)[0] ?? "")
    .join("");
}

export function getUsagePercentage(used: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(100, Math.round((used / total) * 100));
}

export function formatUsageValue({
  used,
  total,
  unit,
  decimals,
}: Pick<UsageLimitData, "used" | "total" | "unit" | "decimals">): string {
  const format = (value: number) =>
    decimals === undefined ? String(value) : value.toFixed(decimals);

  const values = `${format(used)} / ${format(total)}`;
  return unit ? `${values} ${unit}` : values;
}

export function getConsumptionLabel(percentage: number): string {
  return businessAccountsCopy.consumptionTemplate.replace(
    "{percentage}",
    String(percentage),
  );
}

export function toUsageLimitView(limit: UsageLimitData): UsageLimitView {
  const percentage = getUsagePercentage(limit.used, limit.total);

  return {
    ...limit,
    percentage,
    displayValue: formatUsageValue(limit),
    consumptionLabel: getConsumptionLabel(percentage),
    icon: limitIcons[limit.key],
    toneStyle: limitToneStyles[limitToneByKey[limit.key]],
  };
}
