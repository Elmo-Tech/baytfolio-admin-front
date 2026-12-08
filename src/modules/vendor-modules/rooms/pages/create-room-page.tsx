import { BtnV2, PagesHeading, WizardStepper } from "@/shared/components/common";
import { BasicRoomStep } from "../components/create-room/basic-step/basic-room-step";
import { ImagesRoomStep } from "../components/create-room/images-step/images-room-step";
import { PriceRoomStep } from "../components/create-room/price-step/price-room-step";
import { ReviewRoomStep } from "../components/create-room/review-step/review-room-step";
import { CreateRoomBottomBar } from "../components/create-room/create-room-bottom-bar";

import { Save } from "lucide-react";

import { useCreateRoom } from "../hooks/use-create-room";
import { createRoomSteps } from "../constants/rooms.constants";

export const CreateRoomPage = () => {
  const {
    activeStep,
    activeStepIndex,
    form,
    onStepChange,
    onPreviousStep,
    onNextStep,
    onSubmit,
  } = useCreateRoom();

  return (
    <div>
      <PagesHeading
        title="إضافة غرفة جديدة"
        description="أضف بيانات الغرفة التي ستظهر للعملاء على BaytFolio."
      >
        {activeStep === "review" && (
          <BtnV2 type="button" variant="white">
            <Save />
            حفظ والخروج
          </BtnV2>
        )}
      </PagesHeading>

      <form onSubmit={form.handleSubmit(onSubmit)}>
        <WizardStepper
          steps={createRoomSteps}
          activeStep={activeStep}
          onStepChange={onStepChange}
          ariaLabel="خطوات إضافة غرفة"
        />

        <div className="mt-4">
          {activeStep === "basic" && <BasicRoomStep form={form} />}
          {activeStep === "images" && <ImagesRoomStep />}
          {activeStep === "price" && <PriceRoomStep form={form} />}
          {activeStep === "review" && (
            <ReviewRoomStep onStepChange={onStepChange} />
          )}
        </div>

        <CreateRoomBottomBar
          activeStepIndex={activeStepIndex}
          onPreviousStep={onPreviousStep}
          onNextStep={onNextStep}
        />
      </form>
    </div>
  );
};
