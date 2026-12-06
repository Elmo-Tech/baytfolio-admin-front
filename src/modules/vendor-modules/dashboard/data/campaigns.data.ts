export interface DashboardCampaign {
  id: number;
  name: string;
  statusLabel: string;
  startDate: string;
  endDate: string;
  views: number;
  remainingDays: number;
}

export const activeCampaigns: DashboardCampaign[] = [
  {
    id: 1,
    name: "غرفة المعيشة الملكية",
    statusLabel: "نشطة",
    startDate: "7 أكتوبر 2026",
    endDate: "21 أكتوبر 2026",
    views: 1284,
    remainingDays: 14,
  },
  {
    id: 2,
    name: "باقة المجلس الأندلسي المعاصر",
    statusLabel: "نشطة",
    startDate: "12 أكتوبر 2026",
    endDate: "26 أكتوبر 2026",
    views: 840,
    remainingDays: 19,
  },
];
