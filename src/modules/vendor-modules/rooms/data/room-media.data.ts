import content1 from "@/modules/admin-modules/promotions/assets/content-1.jpg";
import content2 from "@/modules/admin-modules/promotions/assets/content-2.jpg";
import content3 from "@/modules/admin-modules/promotions/assets/content-3.jpg";
import roomImage from "@/modules/admin-modules/reviews/assets/room.jpg";

import type { RoomComponentItem, RoomImage } from "../types/rooms.types";

export const roomImages: RoomImage[] = [
  {
    id: "cover",
    image: roomImage,
    caption: "لقطة معمارية شاملة للغرفة",
    meta: "2880 × 1920 • 4.2 MB",
    isCover: true,
  },
  {
    id: "nightstand",
    image: content1,
    caption: "تفاصيل الكومودينو والإنارة",
  },
  {
    id: "wardrobe",
    image: content2,
    caption: "تفاصيل الخزانة المدمجة",
  },
  {
    id: "bed-angle",
    image: content3,
    caption: "زاوية السرير والغرفة",
  },
];

export const roomComponents: RoomComponentItem[] = [
  {
    id: "bed",
    name: "سرير King Size",
    quantity: 1,
    description:
      "هيكل خشب زان متين مكسو بقماش بوكليه عاجي ومبطن بإسفنج عالي الكثافة.",
    attributes: [
      "الخامة: بوكليه عاجي",
      "الهيكل: خشب زان طبيعي",
      "المقاس: 180 × 200 سم",
    ],
  },
  {
    id: "nightstand",
    name: "كومودينو جانبي",
    quantity: 2,
    description: "سطح رخامي بيج طبيعي مع درجين بنظام الإغلاق السلس.",
    attributes: [
      "السطح: رخام ترافرتين بيج",
      "المفصلات: آلية Soft-Close",
      "المقاس: 55 × 45 × 50 سم",
    ],
  },
  {
    id: "wardrobe",
    name: "خزانة ملابس مدمجة",
    quantity: 1,
    description: "إضاءة داخلية ومقابض أنيقة وتقسيم داخلي من الأرفف.",
    attributes: [
      "الأبواب: 6 ضلف",
      "الخامة: قشرة خشب الجوز",
      "المقاس: 280 × 240 × 65 سم",
    ],
  },
  {
    id: "dresser",
    name: "تسريحة مع مرآة معلقة",
    quantity: 1,
    description: "3 أدراج تخزين واسعة مع مرآة ذات إطار خشبي وإنارة دافئة.",
    attributes: [
      "الإنارة: LED مدمج خافت",
      "الخامة: خشب جوز ومعدن برونزي",
      "المقاس: 140 × 80 سم",
    ],
  },
];

export const componentPropertyRows = [
  { id: "size", label: "المقاس", value: "180 × 200", unit: "سم" },
  { id: "material", label: "الخامة", value: "خشب طبيعي وقماش", unit: "الوحدة" },
];
