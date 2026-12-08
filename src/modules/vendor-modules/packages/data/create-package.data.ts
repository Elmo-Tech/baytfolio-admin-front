import roomImage from "@/modules/admin-modules/reviews/assets/room.jpg";

import type { CreatePackageValues } from "../types/packages.types";

export const createPackageDefaults: CreatePackageValues = {
  name: "باقة نورديك الملكية المتكاملة",
  sku: "BAYT-NO-2024",
  about:
    "تشكيلة متكاملة من الأثاث المصنوع من خشب السنديان الطبيعي والكتان النقي، مصممة للشقق العصرية والفيلات ذات الطراز المعماري الهادئ.",
  price: 200000,
};

export const packageMainImage = {
  image: roomImage,
  fileName: "package_hero_living.jpg",
  fileSize: "1.8 MB",
  dimensionsNote:
    "أبعاد متوافقة: 2400 × 1600 بكسل. تم التحقق من الجودة المعمارية للصور.",
};

export const packageReviewBasic = {
  image: roomImage,
  name: "باقة تجهيز غرفة النوم الكاملة",
  code: "PKG-BED-001",
  description:
    "باقة متكاملة تضم مجموعة من غرف الأثاث المختارة لتجهيز المنزل بتصميم متناسق وسعر موحد، مصنوعة من أجود أنواع خشب السنديان والقماش الطبيعي المقاوم للبقع ومجهزة بأرقى التشطيبات المعمارية.",
};
