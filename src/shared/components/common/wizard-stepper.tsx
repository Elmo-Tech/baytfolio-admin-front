import { Fragment } from "react";

import { BtnV2 } from "./btn-v2";

export interface WizardStep<TStep extends string> {
  value: TStep;
  number: string;
  title: string;
  subtitle: string;
}

interface WizardStepperProps<TStep extends string> {
  steps: WizardStep<TStep>[];
  activeStep: TStep;
  onStepChange: (step: TStep) => void;
  ariaLabel: string;
}

export const WizardStepper = <TStep extends string>({
  steps,
  activeStep,
  onStepChange,
  ariaLabel,
}: WizardStepperProps<TStep>) => {
  return (
    <nav
      aria-label={ariaLabel}
      className="rounded-xl border border-border-subtle bg-card p-3"
    >
      <ol className="flex flex-col gap-2 lg:flex-row lg:items-center">
        {steps.map((step, index) => {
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
                <BtnV2
                  type="button"
                  variant="none"
                  onClick={() => onStepChange(step.value)}
                  aria-current={isActive ? "step" : undefined}
                  className={`h-auto! w-full! justify-start gap-3 rounded-xl px-3! py-2.5! text-start transition-colors lg:w-auto! ${
                    isActive
                      ? "bg-brand-navy text-primary-foreground hover:bg-brand-navy"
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
                      className={`block truncate text-[11px] font-normal ${
                        isActive
                          ? "text-primary-foreground/75"
                          : "text-text-secondary"
                      }`}
                    >
                      {isActive ? "الخطوة الحالية" : step.subtitle}
                    </span>
                  </span>
                </BtnV2>
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
};
