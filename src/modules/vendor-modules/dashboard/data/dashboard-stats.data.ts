export type DashboardStatKey =
  | "publishedRooms"
  | "publishedPackages"
  | "activeCampaigns"
  | "pendingCampaigns";

export interface DashboardStat {
  key: DashboardStatKey;
  label: string;
  value: number;
  caption: string;
}

export const dashboardStats: DashboardStat[] = [
  {
    key: "publishedRooms",
    label: "الغرف المنشورة",
    value: 18,
    caption: "غرفة متاحة حاليًا للعملاء",
  },
  {
    key: "publishedPackages",
    label: "الباقات المنشورة",
    value: 6,
    caption: "باقات تجهيز متاحة للاستعراض",
  },
  {
    key: "activeCampaigns",
    label: "حملات ترويج نشطة",
    value: 2,
    caption: "حملات تعمل حاليًا",
  },
  {
    key: "pendingCampaigns",
    label: "حملات بانتظار الموافقة",
    value: 1,
    caption: "بانتظار مراجعة إدارة BaytFolio",
  },
];
