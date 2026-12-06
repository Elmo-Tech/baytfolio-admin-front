import type {
  BusinessAccount,
  UsageLimitData,
} from "../types/business-accounts.types";

export const businessAccount: BusinessAccount = {
  id: "shw-2026-0814",
  reference: "SHW-2026-0814",
  name: "معرض الأثاث الحديث",
  avatarLetter: "م",
  status: "active",
  verified: true,
  plan: {
    name: "باقة النخبة السنوية",
    nameEn: "Enterprise Annual",
    previewNameEn: "Enterprise",
    validUntil: "31 ديسمبر 2025",
    renewal: "تجديد سنوي منظم",
  },
};

/**
 * Rendered right-to-left, so the first item sits on the right edge exactly as
 * in the reference: rooms, packages, team, storage.
 */
export const adminUsageLimits: UsageLimitData[] = [
  {
    key: "rooms",
    title: "الغرف المنشورة",
    used: 42,
    total: 50,
    remaining: "8 غرف متاحة",
  },
  {
    key: "packages",
    title: "باقات التجهيز",
    used: 8,
    total: 10,
    remaining: "باقتان متاحتان",
  },
  {
    key: "team",
    title: "أعضاء الفريق الإداري",
    used: 4,
    total: 5,
    remaining: "مقعد واحد شاغر",
  },
  {
    key: "storage",
    title: "مساحة التخزين",
    used: 3.2,
    total: 5.0,
    unit: "GB",
    decimals: 1,
    remaining: "1.8 GB متاحة للصور والكتالوجات",
  },
];

export const vendorUsageLimits: UsageLimitData[] = [
  {
    key: "rooms",
    title: "الغرف المعروضة",
    used: 42,
    total: 50,
    remaining: "8 غرف متاحة",
  },
  {
    key: "packages",
    title: "باقات الغرف المتاحة",
    used: 8,
    total: 10,
    remaining: "باقتان متاحتان",
  },
  {
    key: "team",
    title: "حسابات فريق المعرض",
    used: 4,
    total: 5,
    remaining: "حساب واحد متاح",
  },
  {
    key: "storage",
    title: "مساحة الكتالوجات والصور",
    used: 3.2,
    total: 5.0,
    unit: "GB",
    decimals: 1,
    remaining: "1.8 GB متاحة",
  },
];
