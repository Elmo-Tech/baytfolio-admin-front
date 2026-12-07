import { BtnV2 } from "@/shared/components/common";
import { FieldError, RadioGroup } from "@/shared/components/ui";
import { SectionCard } from "../../atoms/section-card";
import { VerificationCostSummary } from "../../atoms/showroom-verification/verification-cost-summary";
import { VerificationPlanCard } from "../../atoms/showroom-verification/verification-plan-card";

import { Info, ShieldCheck } from "lucide-react";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import {
  verificationMonthlyPrice,
  verificationPlans,
} from "../../data/verification.data";
import { verificationStatusPresentation } from "../../constants/verification.constants";
import {
  verificationRequestSchema,
  type VerificationRequestValues,
} from "../../schemas/verification.schema";

const verificationFormId = "verification-request-form";

export const UnverifiedStatus = () => {
  const form = useForm<VerificationRequestValues>({
    resolver: zodResolver(verificationRequestSchema),
    defaultValues: {
      plan: "one-month",
      customMonths: 6,
    },
  });

  const presentation = verificationStatusPresentation.unverified;
  const selectedPlan = form.watch("plan");
  const customMonths = form.watch("customMonths");
  const plan = verificationPlans.find((item) => item.key === selectedPlan);
  const months = plan?.months ?? customMonths;
  const total = months * verificationMonthlyPrice;

  const durationLabel =
    plan?.key === "custom"
      ? `${customMonths} شهور`
      : `${plan?.label} (${months} ${months === 1 ? "شهر" : "شهور"})`;

  return (
    <SectionCard
      icon={ShieldCheck}
      title="حالة التوثيق"
      description="يمكنك تقديم طلب لتوثيق معرضك على BaytFolio وتحديد المدة المناسبة لحسابك."
      badge={presentation.label}
      badgeClassName={presentation.badgeClassName}
    >
      <div>
        <h3 className="text-sm font-bold text-text-primary">
          تحديد مدة التوثيق المطلوبة
        </h3>
        <form id={verificationFormId} onSubmit={form.handleSubmit(() => {})}>
          <Controller
            control={form.control}
            name="plan"
            render={({ field, fieldState }) => (
              <div>
                <RadioGroup
                  name={field.name}
                  value={field.value}
                  onValueChange={field.onChange}
                  aria-invalid={fieldState.invalid}
                  className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
                >
                  {verificationPlans.map((item) => (
                    <VerificationPlanCard
                      key={item.key}
                      plan={item}
                      selected={field.value === item.key}
                      customMonths={customMonths}
                      onCustomMonthsChange={(months) =>
                        form.setValue("customMonths", months, {
                          shouldDirty: true,
                          shouldValidate: true,
                        })
                      }
                    />
                  ))}
                </RadioGroup>

                <FieldError aria-invalid={fieldState.invalid} />
              </div>
            )}
          />
        </form>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-background p-4">
        <VerificationCostSummary
          monthlyPrice={verificationMonthlyPrice}
          durationLabel={durationLabel}
          months={months}
          total={total}
        />

        <BtnV2 type="submit" form={verificationFormId}>
          <ShieldCheck className="size-4" />
          طلب توثيق الحساب
        </BtnV2>
      </div>

      <p className="flex items-center gap-1.5 text-xs text-text-secondary">
        <Info className="size-4 min-w-4" />
        بمجرد تقديم الطلب يتم مراجعته من قبل إدارة بيت فويليو خلال 24–48 ساعة
        عمل.
      </p>
    </SectionCard>
  );
};
