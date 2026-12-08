import category1 from "@/modules/admin-modules/categories-and-tags/assets/category1.jpg";
import category2 from "@/modules/admin-modules/categories-and-tags/assets/category2.jpg";
import category3 from "@/modules/admin-modules/categories-and-tags/assets/category3.jpg";
import category4 from "@/modules/admin-modules/categories-and-tags/assets/category4.jpg";
import category5 from "@/modules/admin-modules/categories-and-tags/assets/category5.jpg";
import category6 from "@/modules/admin-modules/categories-and-tags/assets/category6.jpg";
import category7 from "@/modules/admin-modules/categories-and-tags/assets/category7.jpg";
import content1 from "@/modules/admin-modules/promotions/assets/content-1.jpg";

import type {
  PromotionItemOption,
  PromotionItemType,
  PromotionRequest,
} from "../types/promotions.types";

export const promotionRequests: PromotionRequest[] = [
  {
    id: 1,
    itemName: "غرفة نوم ميلانو كونسويت",
    itemCode: "TRK-MLN-2025",
    itemImage: category1,
    itemType: "room",
    status: "pending",
    promotionType: "banner",
    days: 7,
    pricePerDay: "250",
    total: "1,750",
    submittedDate: "15 أكتوبر 2026",
    note: "الطلب بانتظار مراجعة الإدارة والموافقة المعمارية.",
  },
  {
    id: 2,
    itemName: "باقة تجهيز المعيشة العصر",
    itemCode: "PKG-MOD-101",
    itemImage: content1,
    itemType: "package",
    status: "active",
    promotionType: "banner",
    days: 7,
    pricePerDay: "250",
    total: "1,750",
    submittedDate: "12 أكتوبر 2026",
    startDate: "14 أكتوبر 2026",
    endDate: "21 أكتوبر 2026",
  },
  {
    id: 3,
    itemName: "غرفة معيشة عصرية",
    itemCode: "TRK-LVN-3012",
    itemImage: category2,
    itemType: "room",
    status: "rejected",
    promotionType: "banner",
    days: 7,
    pricePerDay: "250",
    total: "1,750",
    submittedDate: "8 أكتوبر 2026",
    note: "صور العنصر لا تستوفي معايير الجودة المطلوبة للترويج.",
  },
  {
    id: 4,
    itemName: "غرفة نوم كلاسيكية فاخرة",
    itemCode: "TRK-CLS-2025",
    itemImage: category3,
    itemType: "room",
    status: "expired",
    promotionType: "banner",
    days: 7,
    pricePerDay: "250",
    total: "1,750",
    submittedDate: "5 أكتوبر 2026",
    startDate: "7 أكتوبر 2026",
    endDate: "14 أكتوبر 2026",
  },
];

export const promotionItemOptions: Record<
  PromotionItemType,
  PromotionItemOption[]
> = {
  room: [
    {
      code: "TRK-MLN-2025",
      name: "غرفة نوم ميلانو كونسويت",
      image: category1,
    },
    {
      code: "TRK-LVN-3012",
      name: "غرفة معيشة نورديك المعمارية",
      image: category2,
    },
    {
      code: "TRK-CLS-2025",
      name: "غرفة نوم كلاسيكية فاخرة",
      image: category3,
    },
    { code: "TRK-LIV-884", name: "غرفة معيشة عصرية", image: category4 },
  ],
  package: [
    {
      code: "PKG-MOD-101",
      name: "باقة تجهيز المعيشة العصر",
      image: content1,
    },
    {
      code: "PKG-PNT-04",
      name: "باقة شقة عصر بنتهاوس الفاخرة",
      image: category5,
    },
    {
      code: "PKG-HAV-01",
      name: "باقة هافانا المودرن المتكاملة",
      image: category6,
    },
    {
      code: "PKG-MLN-08",
      name: "باقة ميلانو إكزيكتيف السكنية",
      image: category7,
    },
  ],
};
