interface VerificationCostSummaryProps {
  monthlyPrice: number;
  durationLabel: string;
  months: number;
  total: number;
}

const formatPrice = (value: number) => `${value.toLocaleString("en-US")} ج.م`;

export const VerificationCostSummary = ({
  monthlyPrice,
  durationLabel,
  months,
  total,
}: VerificationCostSummaryProps) => (
  <div className="flex flex-wrap items-center gap-8">
    <div>
      <p className="text-xs text-text-secondary">سعر التوثيق الشهري</p>
      <p className="my-1 text-base font-bold text-text-primary">
        {formatPrice(monthlyPrice)}{" "}
        <span className="text-xs font-medium text-text-secondary">
          / شهريًا
        </span>
      </p>
      <p className="text-[11px] text-text-secondary">شامل الضريبة والاعتماد</p>
    </div>

    <div>
      <p className="text-xs text-text-secondary">المدة المحددة</p>
      <p className="my-1 text-base font-bold text-text-primary">
        {durationLabel}
      </p>
      <p className="text-[11px] text-text-secondary">
        {months} × {formatPrice(monthlyPrice)}
      </p>
    </div>

    <div>
      <p className="text-xs text-text-secondary">إجمالي تكلفة التوثيق</p>
      <p className="my-1 text-xl font-bold text-text-primary">
        {formatPrice(total)}
      </p>
      <p className="text-[11px] text-text-secondary">المبلغ الإجمالي المستحق</p>
    </div>
  </div>
);
