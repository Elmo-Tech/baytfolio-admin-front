import { Checkbox, FieldLabel } from "@/shared/components/ui";
import { SettingsNumberField } from "../../atoms/settings-number-field";
import { SettingsSectionCard } from "../../atoms/settings-section-card";
import { SettingsSelectField } from "../../atoms/settings-select-field";

import { Controller, type Control } from "react-hook-form";

import { mediaCopy } from "../../constants/content-notifications-copy.constants";
import { sectionPresentation } from "../../constants/general-settings.presentation";
import {
  imageFormatOptions,
  watermarkPolicyOptions,
} from "../../data/content-settings.data";

import type { ContentSettingsValues } from "../../types/general-settings.types";

interface MediaSpecsSectionProps {
  control: Control<ContentSettingsValues>;
}

export const MediaSpecsSection = ({ control }: MediaSpecsSectionProps) => {
  const copy = mediaCopy;
  const presentation = sectionPresentation.media;

  return (
    <SettingsSectionCard
      icon={presentation.icon}
      title={copy.title}
      description={copy.description}
      badge={copy.badge}
      badgeClassName={presentation.badgeClassName}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <SettingsNumberField
          control={control}
          name="maxImageSizeMb"
          label={copy.maxSizeLabel}
          suffix={copy.maxSizeSuffix}
          boxed
        />

        <SettingsSelectField
          control={control}
          name="watermarkPolicy"
          label={copy.watermarkLabel}
          options={watermarkPolicyOptions}
          boxed
          triggerClassName="bg-white"
        />
      </div>

      <Controller
        control={control}
        name="allowedFormats"
        render={({ field }) => (
          <div className="mt-5">
            <FieldLabel className="text-sm font-semibold">
              {copy.formatsLabel}
            </FieldLabel>

            <div className="mt-3 grid grid-cols-2 gap-3 xl:grid-cols-4">
              {imageFormatOptions.map((format) => {
                const checked = field.value.includes(format.key);

                return (
                  <label
                    key={format.key}
                    className="flex cursor-pointer items-center justify-between gap-2 rounded-lg bg-light-sand/30 px-4 py-3"
                  >
                    <span>
                      <span className="block text-sm font-bold text-primary">
                        {format.label}
                      </span>

                      <span className="mt-0.5 block text-[11px] text-text-secondary">
                        {format.description}
                      </span>
                    </span>

                    <Checkbox
                      checked={checked}
                      onCheckedChange={(isChecked) =>
                        field.onChange(
                          isChecked
                            ? [...field.value, format.key]
                            : field.value.filter((key) => key !== format.key),
                        )
                      }
                      aria-label={format.label}
                    />
                  </label>
                );
              })}
            </div>
          </div>
        )}
      />
    </SettingsSectionCard>
  );
};
