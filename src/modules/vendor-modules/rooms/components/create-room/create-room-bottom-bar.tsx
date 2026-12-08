import { BtnV2 } from "@/shared/components/common";

import { ArrowLeft, ArrowRight, Mail, Rocket } from "lucide-react";

import { createRoomSteps } from "../../constants/rooms.constants";

interface CreateRoomBottomBarProps {
  activeStepIndex: number;
  onPreviousStep: () => void;
  onNextStep: () => void;
}

export const CreateRoomBottomBar = ({
  activeStepIndex,
  onPreviousStep,
  onNextStep,
}: CreateRoomBottomBarProps) => {
  const previousStep = createRoomSteps[activeStepIndex - 1];
  const nextStep = createRoomSteps[activeStepIndex + 1];
  const isReviewStep = activeStepIndex === createRoomSteps.length - 1;

  return (
    <div className="sticky bottom-0 z-40 mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-white px-5 py-4 shadow-sm">
      <p className="flex items-center gap-2 text-xs text-text-secondary">
        <span className="size-2 rounded-full bg-primary" />
        يتم الحفظ التلقائي — غير منشورة
      </p>

      <div className="flex flex-wrap items-center gap-3">
        {previousStep && (
          <BtnV2 type="button" variant="white" onClick={onPreviousStep}>
            <ArrowRight />
            السابق: {previousStep.title}
          </BtnV2>
        )}

        {isReviewStep ? (
          <>
            <BtnV2 type="button" variant="white">
              <Mail />
              حفظ كغير منشورة
            </BtnV2>
            <BtnV2 type="button">
              <Rocket />
              نشر الغرفة
            </BtnV2>
          </>
        ) : (
          <>
            <BtnV2 type="button" variant="white">
              حفظ والخروج
            </BtnV2>
            {nextStep && (
              <BtnV2 type="button" onClick={onNextStep}>
                التالي: {nextStep.title}
                <ArrowLeft />
              </BtnV2>
            )}
          </>
        )}
      </div>
    </div>
  );
};
