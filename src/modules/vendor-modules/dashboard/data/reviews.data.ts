export interface DashboardReview {
  id: number;
  product: string;
  rating: number;
  timeAgo: string;
  text: string;
  customer: string;
  reply?: {
    timeAgo: string;
    text: string;
  };
}

export const reviewsSummary = {
  average: 4.7,
  count: 24,
};

export const latestReviews: DashboardReview[] = [
  {
    id: 1,
    product: "طقم صالون ميلانو الفاخر",
    rating: 5,
    timeAgo: "منذ يومين",
    text: "جودة الخامات والتفصيل فاقت التوقعات، والتسليم كان دقيقًا.",
    customer: "فهد العتيبي",
    reply: {
      timeAgo: "منذ يوم",
      text: "شكرًا جدًا على تقييمك، سعداء أن التجربة نالت رضاك ونتشرف بخدمتك دائمًا.",
    },
  },
  {
    id: 2,
    product: "باقة المجلس الأندلسي المعاصر",
    rating: 5,
    timeAgo: "منذ 4 أيام",
    text: "تصميم رائع وأنيق جدًا، نود الاستفسار عن إمكانية تخصيص ألوان الأقمشة وتطعيمات النحاس.",
    customer: "سارة الأحمد",
  },
];
