import { BtnV2 } from "@/shared/components/common";

import { ArrowLeft, ArrowRight, Rocket, Save } from "lucide-react";

import { createPackageSteps } from "../../constants/packages.constants";

interface CreatePackageBottomBarProps {
  activeStepIndex: number;
  onPreviousStep: () => void;
  onNextStep: () => void;
}

export const CreatePackageBottomBar = ({
  activeStepIndex,
  onPreviousStep,
  onNextStep,
}: CreatePackageBottomBarProps) => {
  const previousStep = createPackageSteps[activeStepIndex - 1];
  const nextStep = createPackageSteps[activeStepIndex + 1];
  const isReviewStep = activeStepIndex === createPackageSteps.length - 1;

  return (
    <div className="sticky bottom-0 z-40 mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-white px-5 py-4 shadow-sm">
      <div className="flex flex-wrap items-center gap-3">
        <BtnV2 type="button" variant="white">
          <Save />
          حفظ والخروج
        </BtnV2>

        {previousStep && (
          <BtnV2 type="button" variant="white" onClick={onPreviousStep}>
            <ArrowRight />
            السابق: {previousStep.title}
          </BtnV2>
        )}
      </div>

      {isReviewStep ? (
        <BtnV2 type="button">
          <Rocket />
          نشر الباقة
        </BtnV2>
      ) : (
        nextStep && (
          <BtnV2 type="button" onClick={onNextStep}>
            التالي: {nextStep.title}
            <ArrowLeft />
          </BtnV2>
        )
      )}
    </div>
  );
};
