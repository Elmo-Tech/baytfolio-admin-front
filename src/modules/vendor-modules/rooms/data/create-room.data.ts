import roomImage from "@/modules/admin-modules/reviews/assets/room.jpg";

import type { CreateRoomValues } from "../types/rooms.types";

export const createRoomDefaults: CreateRoomValues = {
  name: "غرفة نوم ميلانو كونسويت",
  category: "bedrooms",
  subcategory: "full-master-bedrooms",
  sku: "TRK-MLN-2025",
  warranty: "five-years",
  about:
    "طقم غرفة نوم رئيسية بتصميم إيطالي معاصر يجمع بين الدفء والفخامة الهادئة. مصممة بخطوط هندسية مدروسة تشمل سريراً مكسواً بالقماش المعالج الفاخر وطاولات سرير رخامية مع خزانة ملابس مدمجة بتشطيب قشرة خشب الجوز الطبيعي.",
  price: 95000,
  discountType: "fixed",
  discountValue: 15000,
  availability: "available",
  preparationDays: 14,
};

export const roomPreview = {
  image: roomImage,
  categoryLabel: "غرف نوم • غرف نوم رئيسية كاملة",
  code: "TRK-MLN-2025",
  title: "غرفة نوم ميلانو كونسويت",
  description:
    "طقم غرفة نوم رئيسية بتصميم إيطالي معاصر يجمع بين الدفء والفخامة الهادئة، مصممة بخطوط هندسية مدروسة.",
};

export const basicCompletionItems = [
  "اسم الغرفة",
  "التصنيف الرئيسي",
  "نبذة عن الغرفة",
  "الضمان المعتمد",
];

export const priceCompletionItems = [
  "السعر الحالي",
  "حالة التوفر",
  "مدة التجهيز",
];
