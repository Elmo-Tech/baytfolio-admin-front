import { useForm } from "react-hook-form";
import { useQueryStates } from "nuqs";
import { zodResolver } from "@hookform/resolvers/zod";

import { createRoomSteps } from "../constants/rooms.constants";
import { createRoomDefaults } from "../data/create-room.data";
import { createRoomSchema } from "../schemas/create-room.schema";
import { createRoomParams } from "../utils/rooms-params";

import type { CreateRoomStepKey } from "../types/rooms.types";

export const useCreateRoom = () => {
  const [params, setParams] = useQueryStates(createRoomParams);
  const activeStep = params.step;
  const activeStepIndex = createRoomSteps.findIndex(
    (step) => step.value === activeStep,
  );

  const form = useForm({
    resolver: zodResolver(createRoomSchema),
    defaultValues: createRoomDefaults,
  });

  const onStepChange = (step: CreateRoomStepKey) => {
    void setParams({ step });
  };

  const onPreviousStep = () => {
    const previousStep = createRoomSteps[activeStepIndex - 1];

    if (previousStep) onStepChange(previousStep.value);
  };

  const onNextStep = () => {
    const nextStep = createRoomSteps[activeStepIndex + 1];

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
