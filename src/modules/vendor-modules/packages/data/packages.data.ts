import category1 from "@/modules/admin-modules/categories-and-tags/assets/category1.jpg";
import category2 from "@/modules/admin-modules/categories-and-tags/assets/category2.jpg";
import category3 from "@/modules/admin-modules/categories-and-tags/assets/category3.jpg";
import category4 from "@/modules/admin-modules/categories-and-tags/assets/category4.jpg";
import category5 from "@/modules/admin-modules/categories-and-tags/assets/category5.jpg";
import category6 from "@/modules/admin-modules/categories-and-tags/assets/category6.jpg";
import category7 from "@/modules/admin-modules/categories-and-tags/assets/category7.jpg";
import content1 from "@/modules/admin-modules/promotions/assets/content-1.jpg";

import type { PackageListItem } from "../types/packages.types";

export const packagesList: PackageListItem[] = [
  {
    id: "penthouse",
    name: "باقة شقة عصر بنتهاوس الفاخرة",
    code: "PKG-PNT-04",
    image: category1,
    roomsCount: 4,
    price: "260,000",
    status: "published",
    updatedAt: "اليوم، 11:30 ص",
  },
  {
    id: "havana",
    name: "باقة هافانا المودرن المتكاملة",
    code: "PKG-HAV-01",
    image: category2,
    roomsCount: 3,
    price: "185,000",
    status: "published",
    updatedAt: "أمس، 04:15 م",
  },
  {
    id: "milano",
    name: "باقة ميلانو إكزيكتيف السكنية",
    code: "PKG-MLN-08",
    image: category3,
    roomsCount: 3,
    price: "198,000",
    status: "published",
    updatedAt: "12 أكتوبر 2026",
  },
  {
    id: "coastal",
    name: "باقة الإطلالة الساحلية المجددة",
    code: "PKG-CST-03",
    image: category4,
    roomsCount: 2,
    price: "130,000",
    status: "published",
    updatedAt: "10 أكتوبر 2026",
  },
  {
    id: "classic",
    name: "باقة السكنية الكلاسيكية الدافئة",
    code: "PKG-CLS-05",
    image: category5,
    roomsCount: 4,
    price: "240,000",
    status: "unpublished",
    updatedAt: "8 أكتوبر 2026",
  },
  {
    id: "studio",
    name: "باقة ستوديو مينيمال للضيافة",
    code: "PKG-STD-02",
    image: category6,
    roomsCount: 2,
    price: "89,000",
    status: "unpublished",
    updatedAt: "5 أكتوبر 2026",
  },
  {
    id: "florence",
    name: "باقة فلورنسا للوحدات المدمجة",
    code: "PKG-FLR-07",
    image: category7,
    roomsCount: 2,
    price: "115,000",
    status: "published",
    updatedAt: "1 أكتوبر 2026",
  },
  {
    id: "oasis",
    name: "باقة الواحة العائلية الرحبة",
    code: "PKG-OAS-09",
    image: content1,
    roomsCount: 5,
    price: "320,000",
    status: "unpublished",
    updatedAt: "28 سبتمبر 2026",
  },
];
