import type { ShowroomIdentityValues } from "../types/showroom-profile.types";

export const showroomIdentityDefaults: ShowroomIdentityValues = {
  showroomName: "Track Furniture",
  activityType: "contemporary-furniture",
  about:
    "معرض متخصص في تصميم وتأثيث الأثاث العصري المعاصر. نقدم حلول تأثيث متكاملة تجمع بين أناقة الهندسة والجمالية الراقية للمشاريع السكنية والتجارية الفاخرة.",
  phone: "+966 50 123 4567",
  whatsapp: "+966 50 123 4567",
};

export const activityTypeOptions = [
  { value: "contemporary-furniture", label: "أثاث ومفروشات معاصرة" },
  { value: "classic-furniture", label: "أثاث كلاسيكي" },
  { value: "office-furniture", label: "أثاث مكتبي" },
  { value: "home-decor", label: "ديكور منزلي" },
];

export const aboutMaxLength = 500;
