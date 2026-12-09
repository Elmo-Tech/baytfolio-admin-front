import type { PermissionGroup } from "../types/team-and-permissions.types";

export const createRolePermissionGroups: PermissionGroup[] = [
  {
    id: "showroom",
    title: "ملف المعرض",
    items: [
      { id: "showroom.view", label: "عرض ملف المعرض" },
      { id: "showroom.edit", label: "تعديل البيانات العامة ومعلومات التواصل" },
    ],
  },
  {
    id: "rooms",
    title: "الغرف",
    items: [
      { id: "rooms.view", label: "عرض الغرف" },
      { id: "rooms.add", label: "إضافة الغرف" },
      { id: "rooms.edit", label: "تعديل الغرف" },
      { id: "rooms.media", label: "إدارة صور ووسائط الغرف" },
    ],
  },
  {
    id: "packages",
    title: "باقات التجهيز",
    items: [
      { id: "packages.view", label: "عرض باقات التجهيز" },
      { id: "packages.add", label: "إنشاء باقة تجهيز" },
      { id: "packages.edit", label: "تعديل باقات التجهيز" },
      { id: "packages.media", label: "إدارة محتوى وصور الباقات" },
    ],
  },
  {
    id: "reviews",
    title: "التقييمات",
    items: [
      { id: "reviews.view", label: "عرض التقييمات" },
      { id: "reviews.reply", label: "الرد على التقييمات" },
      { id: "reviews.edit-reply", label: "تعديل ردود المعرض" },
    ],
  },
  {
    id: "promotions",
    title: "الترويج",
    items: [
      { id: "promotions.create", label: "إنشاء طلبات الترويج" },
      { id: "promotions.view", label: "عرض تفاصيل طلبات الترويج" },
    ],
  },
  {
    id: "analytics",
    title: "التحليلات",
    items: [
      { id: "analytics.view", label: "عرض مؤشرات التفاعل وأداء الترويج" },
    ],
  },
  {
    id: "team",
    title: "الفريق والصلاحيات",
    items: [
      { id: "team.invite", label: "دعوة أعضاء جدد" },
      { id: "team.change-role", label: "تغيير أدوار الأعضاء" },
      { id: "team.toggle", label: "تعطيل وإعادة تفعيل الأعضاء" },
    ],
  },
  {
    id: "contract",
    title: "العقد والاستخدام",
    items: [{ id: "contract.view", label: "عرض ملخص العقد وحدود الاستخدام" }],
  },
];
