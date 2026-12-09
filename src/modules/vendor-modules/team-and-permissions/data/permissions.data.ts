import type {
  PermissionGroup,
  TeamRole,
} from "../types/team-and-permissions.types";

export const permissionGroups: PermissionGroup[] = [
  {
    id: "showroom",
    title: "ملف المعرض",
    items: [
      { id: "showroom.view", label: "عرض الملف العام للمعرض" },
      {
        id: "showroom.manage",
        label: "إدارة البيانات العامة ومعلومات التواصل",
      },
    ],
  },
  {
    id: "rooms",
    title: "الغرف",
    items: [
      { id: "rooms.view", label: "عرض الغرف" },
      { id: "rooms.create", label: "إنشاء وتعديل بيانات الغرف" },
      { id: "rooms.media", label: "إدارة الصور والوسائط والمكونات" },
    ],
  },
  {
    id: "packages",
    title: "باقات التجهيز",
    items: [
      { id: "packages.view", label: "عرض الباقات" },
      { id: "packages.create", label: "إنشاء وتعديل باقات التجهيز" },
      { id: "packages.media", label: "إدارة محتوى وصور الباقات" },
    ],
  },
  {
    id: "reviews",
    title: "التقييمات",
    items: [
      { id: "reviews.view", label: "عرض تقييمات المعرض والغرف" },
      { id: "reviews.reply", label: "الرد على التقييمات وتعديل ردود المعرض" },
    ],
  },
  {
    id: "promotions",
    title: "الترويج",
    items: [
      { id: "promotions.create", label: "إنشاء طلبات الترويج" },
      { id: "promotions.view", label: "عرض تفاصيل طلبات الترويج وحالاتها" },
    ],
  },
  {
    id: "analytics",
    title: "التحليلات",
    items: [
      {
        id: "analytics.view",
        label: "عرض مؤشرات التفاعل المجمعة وأداء الترويج",
      },
    ],
  },
  {
    id: "team",
    title: "الفريق والصلاحيات",
    items: [
      { id: "team.invite", label: "دعوة أعضاء جدد وإدارة الدعوات" },
      { id: "team.change-role", label: "تغيير أدوار أعضاء الفريق" },
      { id: "team.toggle", label: "تعطيل وإعادة تفعيل أعضاء الفريق" },
    ],
  },
  {
    id: "contract",
    title: "العقد والاستخدام",
    items: [
      {
        id: "contract.view",
        label: "عرض ملخص العقد وحدود الاستخدام المتاحة للمعرض",
      },
    ],
  },
];

const allPermissionIds = permissionGroups.flatMap((group) =>
  group.items.map((item) => item.id),
);

export const teamRoles: TeamRole[] = [
  {
    id: "owner",
    name: "المالك",
    membersCount: 1,
    description:
      "يمتلك صلاحيات إدارة المعرض ومحتواه وفريقه، مع إمكانية الاطلاع على بيانات العقد والاستخدام المسموح بها.",
    grantedPermissionIds: allPermissionIds,
  },
  {
    id: "manager",
    name: "المدير",
    membersCount: 1,
    description:
      "يدير محتوى المعرض وفريقه بشكل يومي، مع متابعة الترويج والتحليلات دون الاطلاع على بيانات العقد.",
    grantedPermissionIds: allPermissionIds.filter(
      (id) => id !== "contract.view" && id !== "team.change-role",
    ),
  },
  {
    id: "content-editor",
    name: "محرر المحتوى",
    membersCount: 1,
    description:
      "يركز على إنشاء وتحرير محتوى الغرف وباقات التجهيز وصورها، دون إدارة الفريق أو الترويج.",
    grantedPermissionIds: [
      "showroom.view",
      "rooms.view",
      "rooms.create",
      "rooms.media",
      "packages.view",
      "packages.create",
      "packages.media",
      "reviews.view",
    ],
  },
  {
    id: "reviews-manager",
    name: "مسؤول التقييمات",
    membersCount: 0,
    description:
      "يتابع تقييمات العملاء على المعرض والغرف ويرد عليها، مع الاطلاع على الغرف والباقات.",
    grantedPermissionIds: [
      "rooms.view",
      "packages.view",
      "reviews.view",
      "reviews.reply",
    ],
  },
];
