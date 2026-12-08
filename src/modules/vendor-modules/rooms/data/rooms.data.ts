import category1 from "@/modules/admin-modules/categories-and-tags/assets/category1.jpg";
import category2 from "@/modules/admin-modules/categories-and-tags/assets/category2.jpg";
import category3 from "@/modules/admin-modules/categories-and-tags/assets/category3.jpg";
import category4 from "@/modules/admin-modules/categories-and-tags/assets/category4.jpg";
import category5 from "@/modules/admin-modules/categories-and-tags/assets/category5.jpg";
import category6 from "@/modules/admin-modules/categories-and-tags/assets/category6.jpg";

import type { RoomListItem } from "../types/rooms.types";

export const roomsCapacity = { used: 23, total: 30 };

export const roomsList: RoomListItem[] = [
  {
    id: "milano",
    name: "غرفة نوم ميلانو كونسويت",
    code: "TRK-MLN-2025",
    image: category1,
    category: "غرفة نوم",
    subcategory: "غرف نوم ماستر",
    price: "95,000",
    availability: "available",
    status: "published",
    updatedAt: "اليوم، 11:30 ص",
  },
  {
    id: "tuscany",
    name: "غرفة معيشة توسكانا المعمارية",
    code: "TRK-LIV-884",
    image: category2,
    category: "غرفة معيشة",
    subcategory: "طقم معيشة كامل",
    price: "135,000",
    availability: "available",
    status: "published",
    updatedAt: "أمس",
  },
  {
    id: "verona",
    name: "غرفة طعام فيرونا الرخامية",
    code: "TRK-DIN-402",
    image: category3,
    category: "غرفة سفرة",
    subcategory: "سفرة 8 كراسي",
    price: "110,000",
    availability: "unavailable",
    status: "published",
    updatedAt: "12 أكتوبر 2026",
  },
  {
    id: "andalus",
    name: "غرفة نوم أندلس ماستر",
    code: "TRK-MLN-310",
    image: category4,
    category: "غرفة نوم",
    subcategory: "غرف نوم ماستر",
    price: "82,000",
    availability: "available",
    status: "unpublished",
    updatedAt: "10 أكتوبر 2026",
  },
  {
    id: "arabesque",
    name: "صالون أرابيسك نيو كلاسيك",
    code: "TRK-MJL-109",
    image: category5,
    category: "مجالس وصالونات",
    price: "165,000",
    availability: "available",
    status: "published",
    updatedAt: "8 أكتوبر 2026",
  },
  {
    id: "quattro",
    name: "مكتب تنفيذي إكسترا كواترو",
    code: "TRK-OFF-052",
    image: category6,
    category: "مكاتب منزلية",
    subcategory: "مكاتب تنفيذية",
    price: "58,000",
    availability: "unavailable",
    status: "unpublished",
    updatedAt: "5 أكتوبر 2026",
  },
];
