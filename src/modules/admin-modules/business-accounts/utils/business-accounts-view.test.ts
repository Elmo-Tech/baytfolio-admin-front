import { describe, expect, it } from "vitest";

import { limitIcons } from "../constants/business-accounts.constants";
import { adminUsageLimits } from "../data/business-accounts.data";

import {
  formatUsageValue,
  getAccountInitials,
  getUsagePercentage,
  toUsageLimitView,
} from "./business-accounts-view";

describe("business accounts view utils", () => {
  it("calculates rounded, capped usage percentages", () => {
    expect(getUsagePercentage(3.2, 5)).toBe(64);
    expect(getUsagePercentage(42, 50)).toBe(84);
    expect(getUsagePercentage(9, 5)).toBe(100);
    expect(getUsagePercentage(1, 0)).toBe(0);
  });

  it("formats limit values with and without a unit", () => {
    expect(formatUsageValue({ used: 3.2, total: 5, unit: "GB" })).toBe(
      "3.2 / 5 GB",
    );
    expect(formatUsageValue({ used: 4, total: 5 })).toBe("4 / 5");
  });

  it("builds a view model from domain data", () => {
    const storageLimit = adminUsageLimits.find(({ key }) => key === "storage");

    if (!storageLimit) {
      throw new Error("Storage limit fixture is missing");
    }

    const storage = toUsageLimitView(storageLimit);

    expect(storage.percentage).toBe(64);
    expect(storage.displayValue).toBe("3.2 / 5.0 GB");
    expect(storage.icon).toBe(limitIcons.storage);
    expect(storage.toneStyle.bar).toContain("users-stat-warning");
  });

  it("derives account initials from the first two words", () => {
    expect(getAccountInitials("معرض الأثاث الحديث")).toBe("ما");
  });
});
