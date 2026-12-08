import category1 from "@/modules/admin-modules/categories-and-tags/assets/category1.jpg";
import category2 from "@/modules/admin-modules/categories-and-tags/assets/category2.jpg";
import category3 from "@/modules/admin-modules/categories-and-tags/assets/category3.jpg";
import content1 from "@/modules/admin-modules/promotions/assets/content-1.jpg";
import content2 from "@/modules/admin-modules/promotions/assets/content-2.jpg";
import content3 from "@/modules/admin-modules/promotions/assets/content-3.jpg";

import type { PackageRoomItem } from "../types/packages.types";

export const selectedPackageRooms: PackageRoomItem[] = [
  {
    id: "milano",
    name: "غرفة نوم ميلانو كونسويت",
    sku: "TRK-MLN-2025",
    image: category1,
    price: "95,000",
    status: "published",
  },
  {
    id: "nordic-living",
    name: "غرفة معيشة نورديك المعمارية",
    sku: "TRK-LVN-3012",
    image: category2,
    price: "80,000",
    status: "published",
  },
  {
    id: "portofino-dining",
    name: "غرفة طعام بورتوفينو الحديثة",
    sku: "TRK-DNG-1044",
    image: category3,
    price: "65,000",
    status: "unpublished",
  },
];

export const availablePackageRooms: PackageRoomItem[] = [
  {
    id: "classic-bedroom",
    name: "غرفة نوم كلاسيكية فاخرة",
    sku: "TRK-CLS-2025",
    image: content1,
    category: "غرفة نوم",
    price: "80,000",
    status: "published",
    isSelected: true,
  },
  {
    id: "nordic-living-room",
    name: "غرفة معيشة عصرية نورديك",
    sku: "TRK-LIV-2025",
    image: content2,
    category: "غرفة معيشة",
    price: "110,000",
    status: "published",
    isSelected: true,
  },
  {
    id: "silver-dining",
    name: "غرفة طعام مودرن سيلفر",
    sku: "TRK-DIN-2025",
    image: content3,
    category: "غرفة سفرة",
    price: "65,000",
    status: "unpublished",
  },
  {
    id: "milano-bedroom",
    name: "غرفة نوم ميلانو كونسويت",
    sku: "TRK-MLN-2025",
    image: category1,
    category: "غرفة نوم",
    price: "95,000",
    status: "published",
    isAlreadyAdded: true,
  },
];

export const reviewPackageRooms: PackageRoomItem[] = [
  {
    id: "milano",
    name: "غرفة نوم ميلانو كونسويت",
    sku: "TRK-MLN-2025",
    image: category1,
    price: "95,000",
    status: "published",
  },
  {
    id: "classic-bedroom",
    name: "غرفة نوم كلاسيكية فاخرة",
    sku: "TRK-CLS-2025",
    image: content1,
    price: "80,000",
    status: "published",
  },
  {
    id: "silver-dining",
    name: "غرفة طعام مودرن سيلفر",
    sku: "TRK-DIN-2025",
    image: content3,
    price: "65,000",
    status: "unpublished",
  },
];
