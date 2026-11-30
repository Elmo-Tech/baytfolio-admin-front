import { IdCard, ScrollText, ShieldAlert, ShieldCheck } from "lucide-react";

import type { ActivityLogStat } from "../types/activity-log.types";

export const activityLogStats: ActivityLogStat[] = [
  {
    key: "total",
    title: "إجمالي العمليات اليوم",
    value: 148,
    badge: "+12%",
    footerStart: "معدل النشاط التخيلي",
    footerEnd: "~18 عملية/ساعة",
    progress: 68,
    icon: ScrollText,
  },
  {
    key: "critical",
    title: "الإجراءات الحساسة / الحرجة",
    value: 6,
    badge: "تتطلب تدقيقًا",
    footerStart: "صلاحيات، كاش، إيقافات",
    footerEnd: "100% موثقة ومطابقة",
    progress: 40,
    icon: ShieldAlert,
  },
  {
    key: "admins",
    title: "المشرفون المتفاعلون اليوم",
    value: 7,
    subtitle: "من أصل 12 مسؤول",
    footerStart: "جلسات نشطة حاليًا",
    footerEnd: "4 جلسات متصلة",
    progress: 58,
    icon: IdCard,
  },
  {
    key: "denied",
    title: "محاولات الوصول المرفوضة",
    value: 0,
    badge: "حالة الأمان ممتازة",
    footerStart: "جدار الحماية الإداري (WAF)",
    footerEnd: "نشط وبدون إنذارات",
    progress: 100,
    icon: ShieldCheck,
  },
];
