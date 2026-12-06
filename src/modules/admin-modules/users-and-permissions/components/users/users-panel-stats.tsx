import { StatCard } from "@/shared/components/ui";

import { UserCheck, UserRoundX, UsersRound } from "lucide-react";

export const UsersPanelStats = () => {
  return (
    <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
      <StatCard
        title="إجمالي المستخدمين"
        value={12}
        description="الحسابات الإدارية المسجلة"
        icon={UsersRound}
        iconClassName="bg-primary/10 text-primary"
      />

      <StatCard
        title="حسابات نشطة"
        value={8}
        description="تمتلك صلاحية الدخول الحالي"
        icon={UserCheck}
        iconClassName="bg-status-active-bg text-status-active-fg"
      />

      <StatCard
        title="حسابات موقوفة"
        value={4}
        description="وصولها إلى بوابة الإدارة مغلق حالياً"
        icon={UserRoundX}
        iconClassName="bg-status-suspended-bg text-status-suspended-fg"
      />
    </div>
  );
};
