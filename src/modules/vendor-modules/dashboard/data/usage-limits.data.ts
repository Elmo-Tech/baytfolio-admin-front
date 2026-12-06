export interface UsageLimit {
  key: string;
  label: string;
  used: number;
  total: number;
  unit: string;
}

export const usageLimits: UsageLimit[] = [
  { key: "rooms", label: "الغرف", used: 23, total: 30, unit: "غرف" },
  {
    key: "packages",
    label: "باقات التجهيز",
    used: 8,
    total: 15,
    unit: "باقات",
  },
];
