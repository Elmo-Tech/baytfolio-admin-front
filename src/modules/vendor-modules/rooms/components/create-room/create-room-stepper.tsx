import { Fragment } from "react";

import { createRoomSteps } from "../../constants/rooms.constants";

import type { CreateRoomStepKey } from "../../types/rooms.types";

interface CreateRoomStepperProps {
  activeStep: CreateRoomStepKey;
  onStepChange: (step: CreateRoomStepKey) => void;
}

export const CreateRoomStepper = ({
  activeStep,
  onStepChange,
}: CreateRoomStepperProps) => {
  return (
    <nav
      aria-label="خطوات إضافة غرفة"
      className="rounded-xl border border-border-subtle bg-card p-3"
    >
      <ol className="flex flex-col gap-2 lg:flex-row lg:items-center">
        {createRoomSteps.map((step, index) => {
          const isActive = step.value === activeStep;

          return (
            <Fragment key={step.value}>
              {index > 0 && (
                <li
                  aria-hidden="true"
                  className="hidden h-px min-w-6 flex-1 bg-border lg:block"
                />
              )}
              <li className="shrink-0">
                <button
                  type="button"
                  onClick={() => onStepChange(step.value)}
                  aria-current={isActive ? "step" : undefined}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start transition-colors lg:w-auto ${
                    isActive
                      ? "bg-brand-navy text-primary-foreground"
                      : "hover:bg-background"
                  }`}
                >
                  <span
                    className={`flex size-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                      isActive
                        ? "bg-white/15 text-primary-foreground"
                        : "bg-background text-text-secondary"
                    }`}
                  >
                    {step.number}
                  </span>
                  <span className="min-w-0">
                    <span
                      className={`block truncate text-sm font-bold ${
                        isActive
                          ? "text-primary-foreground"
                          : "text-text-primary"
                      }`}
                    >
                      {step.title}
                    </span>
                    <span
                      className={`block truncate text-[11px] ${
                        isActive
                          ? "text-primary-foreground/75"
                          : "text-text-secondary"
                      }`}
                    >
                      {isActive ? "الخطوة الحالية" : step.subtitle}
                    </span>
                  </span>
                </button>
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
};
