import type {
  CreatePackageStepKey,
  PackageStatus,
  SelectOption,
} from "../types/packages.types";

export const createPackageRoute = "/vendor/packages/create";

export const createPackageSteps: {
  value: CreatePackageStepKey;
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
    value: "contents",
    number: "02",
    title: "المحتويات والسعر",
    subtitle: "اختيار الغرف والتسعير",
  },
  {
    value: "review",
    number: "03",
    title: "المعاينة والنشر",
    subtitle: "المراجعة النهائية",
  },
];

export const createPackageStepDescriptions: Record<
  CreatePackageStepKey,
  string
> = {
  basic: "أدخل البيانات الأساسية للباقة التي ستظهر للعملاء على BaytFolio.",
  contents: "حدد الغرف التي تشملها الباقة وسعرها المعروض للعملاء.",
  review: "راجع بيانات الباقة قبل معاينتها ونشرها على BaytFolio.",
};

const allOption: SelectOption = { value: "all", label: "الكل" };

export const packageFilterOptions = {
  status: [
    allOption,
    { value: "published", label: "منشورة" },
    { value: "unpublished", label: "غير منشورة" },
  ],
  sort: [
    { value: "recently-updated", label: "الترتيب: الأحدث تعديلاً" },
    { value: "oldest-updated", label: "الترتيب: الأقدم تعديلاً" },
    { value: "highest-price", label: "الترتيب: الأعلى سعراً" },
    { value: "lowest-price", label: "الترتيب: الأقل سعراً" },
  ],
};

export const packageRoomCategoryOptions: SelectOption[] = [
  { value: "all", label: "كل التصنيفات" },
  { value: "bedrooms", label: "غرف نوم" },
  { value: "living", label: "غرفة معيشة" },
  { value: "dining", label: "غرفة سفرة" },
];

export const statusPresentation: Record<
  PackageStatus,
  { label: string; className: string; dotClassName: string }
> = {
  published: {
    label: "منشورة",
    className: "bg-success/10 text-success",
    dotClassName: "bg-success",
  },
  unpublished: {
    label: "غير منشورة",
    className: "bg-muted text-text-secondary",
    dotClassName: "bg-text-secondary",
  },
};
