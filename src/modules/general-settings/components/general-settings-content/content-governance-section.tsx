import { SettingsNumberField } from "../../atoms/settings-number-field";
import { SettingsSectionCard } from "../../atoms/settings-section-card";
import { SettingsToggleField } from "../../atoms/settings-toggle-field";
import { FieldLabel, RadioGroup, RadioGroupItem } from "@/shared/components/ui";

import { Check, ListChecks } from "lucide-react";

import { Controller, type Control } from "react-hook-form";

import { governanceCopy } from "../../constants/content-notifications-copy.constants";
import {
  publishingModeFootnoteClassNames,
  sectionPresentation,
} from "../../constants/general-settings.presentation";
import { publishingModeOptions } from "../../data/content-settings.data";

import type { ContentSettingsValues } from "../../types/general-settings.types";

interface ContentGovernanceSectionProps {
  control: Control<ContentSettingsValues>;
}

export const ContentGovernanceSection = ({
  control,
}: ContentGovernanceSectionProps) => {
  const copy = governanceCopy;
  const presentation = sectionPresentation.governance;

  return (
    <SettingsSectionCard
      icon={presentation.icon}
      title={copy.title}
      description={copy.description}
      badge={copy.badge}
      badgeClassName={presentation.badgeClassName}
    >
      <Controller
        control={control}
        name="publishingMode"
        render={({ field }) => (
          <div>
            <FieldLabel>{copy.publishingModeLabel}</FieldLabel>

            <RadioGroup
              value={field.value}
              onValueChange={field.onChange}
              className="mt-3 grid-cols-1 gap-3 md:grid-cols-2"
            >
              {publishingModeOptions.map((option) => {
                const isActive = field.value === option.value;

                return (
                  <label
                    key={option.value}
                    className={`flex cursor-pointer items-start gap-3 rounded-lg p-4 transition-colors ${
                      isActive
                        ? "border border-primary bg-light-sand/40"
                        : "bg-light-sand/30"
                    }`}
                  >
                    <RadioGroupItem
                      value={option.value}
                      aria-label={option.title}
                      className="mt-1"
                    />

                    <span>
                      <span className="block text-sm font-bold text-primary">
                        {option.title}
                      </span>

                      <span className="mt-1 block text-xs leading-5 text-text-secondary">
                        {option.description}
                      </span>

                      <span
                        className={`mt-2 flex items-center gap-1 text-[11px] font-medium ${publishingModeFootnoteClassNames[option.value]}`}
                      >
                        {isActive && <Check className="size-3.5" />}
                        {option.footnote}
                      </span>
                    </span>
                  </label>
                );
              })}
            </RadioGroup>
          </div>
        )}
      />

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        <SettingsNumberField
          control={control}
          name="autoSuspendReportThreshold"
          label={copy.reportThresholdLabel}
          helper={copy.reportThresholdHelper}
          suffix={copy.reportThresholdSuffix}
          boxed
        />

        <SettingsToggleField
          control={control}
          name="bannedWordsFilterEnabled"
          title={copy.bannedWordsTitle}
          description={copy.bannedWordsDescription}
          className="rounded-lg bg-light-sand/30 p-4"
          footnote={
            <button
              type="button"
              className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-primary hover:underline"
            >
              <ListChecks className="size-3.5" />
              {copy.bannedWordsLink}
            </button>
          }
        />
      </div>
    </SettingsSectionCard>
  );
};
