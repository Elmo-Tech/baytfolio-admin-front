export type ContentStatusGroupKey = "rooms" | "packages";

export interface ContentStatusGroup {
  key: ContentStatusGroupKey;
  label: string;
  unit: string;
  total: number;
  published: number;
  unpublished: number;
}

export const contentStatusGroups: ContentStatusGroup[] = [
  {
    key: "rooms",
    label: "الغرف المعمارية",
    unit: "غرفة",
    total: 23,
    published: 18,
    unpublished: 5,
  },
  {
    key: "packages",
    label: "باقات التجهيز",
    unit: "باقات",
    total: 8,
    published: 6,
    unpublished: 2,
  },
];
