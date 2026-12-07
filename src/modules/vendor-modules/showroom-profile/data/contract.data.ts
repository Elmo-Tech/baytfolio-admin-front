import {
  Calendar,
  DoorOpen,
  Hourglass,
  Package,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export const contractData = {
  number: "CTR-2026-084",
  statusLabel: "عقد سنوي نشط",
  stateLabel: "ساري",
  startDate: "1 يناير 2026",
  endDate: "31 ديسمبر 2026",
  remainingDays: 74,
  value: 85000,
};

export interface ContractUsageItem {
  key: string;
  label: string;
  caption: string;
  used: number;
  total: number;
  unit: string;
  barClassName: string;
  icon: LucideIcon;
}

export const contractUsage: ContractUsageItem[] = [
  {
    key: "rooms",
    label: "الغرف",
    caption: "المساحات المعروضة",
    used: 23,
    total: 30,
    unit: "غرفة",
    barClassName: "bg-brand-navy",
    icon: DoorOpen,
  },
  {
    key: "packages",
    label: "باقات التجهيز",
    caption: "الحزم المتكاملة",
    used: 8,
    total: 15,
    unit: "باقة",
    barClassName: "bg-accent",
    icon: Package,
  },
];

export const contractStats = [
  {
    key: "start",
    label: "تاريخ بداية العقد",
    value: contractData.startDate,
    icon: Calendar,
  },
  {
    key: "end",
    label: "تاريخ نهاية العقد",
    value: contractData.endDate,
    icon: Calendar,
  },
  {
    key: "remaining",
    label: "المدة المتبقية",
    value: `متبقي ${contractData.remainingDays} يومًا`,
    icon: Hourglass,
  },
  {
    key: "value",
    label: "قيمة العقد",
    value: `${contractData.value.toLocaleString("en-US")} ج.م`,
    caption: "قيمة الاشتراك السنوي التعاقدي",
    icon: Wallet,
  },
];
