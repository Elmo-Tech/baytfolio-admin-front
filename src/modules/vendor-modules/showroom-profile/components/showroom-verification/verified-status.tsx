import { SectionCard } from "../../atoms/section-card";

import { BadgeCheck, Calendar, Wallet } from "lucide-react";

import { verificationActive } from "../../data/verification.data";
import { verificationStatusPresentation } from "../../constants/verification.constants";

const formatPrice = (value: number) => `${value.toLocaleString("en-US")} ج.م`;

export const VerifiedStatus = () => {
  const presentation = verificationStatusPresentation.verified;

  return (
    <SectionCard
      icon={BadgeCheck}
      title="حالة التوثيق"
      badge={presentation.label}
      badgeClassName={presentation.badgeClassName}
    >
      <div className="grid gap-4 rounded-xl bg-background p-4 sm:grid-cols-3">
        <div>
          <p className="flex items-center gap-1.5 text-xs text-text-secondary">
            <Calendar className="size-4" />
            تاريخ بداية التوثيق
          </p>
          <p className="mt-1.5 text-base font-bold text-text-primary">
            {verificationActive.startDate}
          </p>
        </div>

        <div>
          <p className="flex items-center gap-1.5 text-xs text-text-secondary">
            <Calendar className="size-4" />
            تاريخ نهاية التوثيق
          </p>
          <p className="mt-1.5 text-base font-bold text-text-primary">
            {verificationActive.endDate}
          </p>
        </div>

        <div>
          <p className="flex items-center gap-1.5 text-xs text-text-secondary">
            <Wallet className="size-4" />
            المبلغ المدفوع
          </p>
          <p className="mt-1.5 text-base font-bold text-text-primary">
            {formatPrice(verificationActive.paidAmount)}
          </p>
        </div>
      </div>
    </SectionCard>
  );
};
