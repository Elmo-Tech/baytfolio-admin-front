import { Link } from "react-router";
import { PagesHeading, WizardStepper } from "@/shared/components/common";
import { BasicPackageStep } from "../components/create-package/basic-step/basic-package-step";
import { ContentsPackageStep } from "../components/create-package/contents-step/contents-package-step";
import { CreatePackageBottomBar } from "../components/create-package/create-package-bottom-bar";
import { ReviewPackageStep } from "../components/create-package/review-step/review-package-step";

import { ChevronLeft } from "lucide-react";

import {
  createPackageStepDescriptions,
  createPackageSteps,
} from "../constants/packages.constants";
import { useCreatePackage } from "../hooks/use-create-package";

export const CreatePackagePage = () => {
  const {
    activeStep,
    activeStepIndex,
    form,
    onStepChange,
    onPreviousStep,
    onNextStep,
    onSubmit,
  } = useCreatePackage();

  return (
    <div>
      {activeStep === "review" && (
        <nav
          aria-label="مسار التنقل"
          className="flex items-center gap-1 pb-3 text-xs text-text-secondary"
        >
          <Link to="/vendor/packages" className="hover:text-text-primary">
            باقات التجهيز
          </Link>
          <ChevronLeft className="size-3.5" />
          <span className="font-medium text-text-primary">
            إضافة باقة جديدة
          </span>
        </nav>
      )}

      <PagesHeading
        title="إضافة باقة تجهيز"
        description={createPackageStepDescriptions[activeStep]}
      />

      <form onSubmit={form.handleSubmit(onSubmit)}>
        <WizardStepper
          steps={createPackageSteps}
          activeStep={activeStep}
          onStepChange={onStepChange}
          ariaLabel="خطوات إضافة باقة"
        />

        <div className="mt-4">
          {activeStep === "basic" && <BasicPackageStep form={form} />}
          {activeStep === "contents" && <ContentsPackageStep form={form} />}
          {activeStep === "review" && (
            <ReviewPackageStep onStepChange={onStepChange} />
          )}
        </div>

        <CreatePackageBottomBar
          activeStepIndex={activeStepIndex}
          onPreviousStep={onPreviousStep}
          onNextStep={onNextStep}
        />
      </form>
    </div>
  );
};
