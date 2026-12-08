import { useForm } from "react-hook-form";
import { useQueryStates } from "nuqs";
import { zodResolver } from "@hookform/resolvers/zod";

import { createPackageSteps } from "../constants/packages.constants";
import { createPackageDefaults } from "../data/create-package.data";
import { createPackageSchema } from "../schemas/create-package.schema";
import { createPackageParams } from "../utils/packages-params";

import type { CreatePackageStepKey } from "../types/packages.types";

export const useCreatePackage = () => {
  const [params, setParams] = useQueryStates(createPackageParams);
  const activeStep = params.step;
  const activeStepIndex = createPackageSteps.findIndex(
    (step) => step.value === activeStep,
  );

  const form = useForm({
    resolver: zodResolver(createPackageSchema),
    defaultValues: createPackageDefaults,
  });

  const onStepChange = (step: CreatePackageStepKey) => {
    void setParams({ step });
  };

  const onPreviousStep = () => {
    const previousStep = createPackageSteps[activeStepIndex - 1];

    if (previousStep) onStepChange(previousStep.value);
  };

  const onNextStep = () => {
    const nextStep = createPackageSteps[activeStepIndex + 1];

    if (nextStep) onStepChange(nextStep.value);
  };

  const onSubmit = () => {
    // UI phase only: no backend yet.
  };

  return {
    activeStep,
    activeStepIndex,
    form,
    onStepChange,
    onPreviousStep,
    onNextStep,
    onSubmit,
  };
};
