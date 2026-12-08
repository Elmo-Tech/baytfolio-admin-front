import type {
  CreateRoomStepKey,
  RoomAvailability,
  RoomStatus,
  SelectOption,
} from "../types/rooms.types";

export const createRoomRoute = "/vendor/rooms/create";

export const createRoomSteps: {
  value: CreateRoomStepKey;
  number: string;
  title: string;
  subtitle: string;
}[] = [
  {
    value: "basic",
    number: "01",
    title: "المعلومات الأساسية",
    subtitle: "البيانات الأساسية",
  },
  {
    value: "images",
    number: "02",
    title: "الصور والمكونات",
    subtitle: "التشكيل البصري",
  },
  {
    value: "price",
    number: "03",
    title: "السعر والتوفر",
    subtitle: "المخزون والتسليم",
  },
  {
    value: "review",
    number: "04",
    title: "المعاينة والنشر",
    subtitle: "المراجعة النهائية",
  },
];

export const categoryOptions: SelectOption[] = [
  { value: "bedrooms", label: "غرف نوم" },
  { value: "living", label: "غرفة معيشة" },
  { value: "dining", label: "غرفة سفرة" },
  { value: "majlis", label: "مجالس وصالونات" },
  { value: "office", label: "مكاتب منزلية" },
];

export const subcategoryOptions: SelectOption[] = [
  { value: "full-master-bedrooms", label: "غرف نوم رئيسية كاملة" },
  { value: "master-bedrooms", label: "غرف نوم ماستر" },
  { value: "full-living", label: "طقم معيشة كامل" },
  { value: "dining-eight", label: "سفرة 8 كراسي" },
  { value: "executive-office", label: "مكاتب تنفيذية" },
];

export const warrantyOptions: SelectOption[] = [
  { value: "five-years", label: "5 سنوات ضد عيوب الصناعة" },
  { value: "three-years", label: "3 سنوات ضد عيوب الصناعة" },
  { value: "one-year", label: "سنة ضد عيوب الصناعة" },
];

const allOption: SelectOption = { value: "all", label: "الكل" };

export const roomFilterOptions = {
  category: [allOption, ...categoryOptions],
  subcategory: [allOption, ...subcategoryOptions],
  availability: [
    allOption,
    { value: "available", label: "متاحة" },
    { value: "unavailable", label: "غير متاحة" },
  ],
  status: [
    allOption,
    { value: "published", label: "منشورة" },
    { value: "unpublished", label: "غير منشورة" },
  ],
  sort: [
    { value: "recently-updated", label: "الأحدث تعديلاً" },
    { value: "oldest-updated", label: "الأقدم تعديلاً" },
    { value: "highest-price", label: "الأعلى سعراً" },
    { value: "lowest-price", label: "الأقل سعراً" },
  ],
};

export const availabilityPresentation: Record<
  RoomAvailability,
  { label: string; className: string; dotClassName: string }
> = {
  available: {
    label: "متاحة",
    className: "bg-success/10 text-success",
    dotClassName: "bg-success",
  },
  unavailable: {
    label: "غير متاحة",
    className: "bg-muted text-text-secondary",
    dotClassName: "bg-text-secondary",
  },
};

export const statusPresentation: Record<
  RoomStatus,
  { label: string; className: string }
> = {
  published: { label: "منشورة", className: "bg-success/10 text-success" },
  unpublished: {
    label: "غير منشورة",
    className: "bg-muted text-text-secondary",
  },
};

export const discountOptions = [
  { value: "none", label: "بدون خصم" },
  { value: "fixed", label: "مبلغ ثابت" },
  { value: "percentage", label: "نسبة مئوية" },
] as const;
