import { SettingsNumberField } from "../../atoms/settings-number-field";
import { SettingsSectionCard } from "../../atoms/settings-section-card";
import { SettingsSelectField } from "../../atoms/settings-select-field";
import { SettingsToggleField } from "../../atoms/settings-toggle-field";

import type { Control } from "react-hook-form";

import { bundleCopy } from "../../constants/content-notifications-copy.constants";
import { sectionPresentation } from "../../constants/general-settings.presentation";
import { bundleDiscountPolicyOptions } from "../../data/content-settings.data";

import type { ContentSettingsValues } from "../../types/general-settings.types";

interface BundlePolicySectionProps {
  control: Control<ContentSettingsValues>;
}

export const BundlePolicySection = ({ control }: BundlePolicySectionProps) => {
  const copy = bundleCopy;
  const presentation = sectionPresentation.bundle;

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
          name="minBundleRooms"
          label={copy.minRoomsLabel}
          suffix={copy.minRoomsSuffix}
          boxed
        />

        <SettingsNumberField
          control={control}
          name="maxBundleRooms"
          label={copy.maxRoomsLabel}
          suffix={copy.maxRoomsSuffix}
          boxed
        />

        <SettingsSelectField
          control={control}
          name="bundleDiscountPolicy"
          label={copy.discountPolicyLabel}
          options={bundleDiscountPolicyOptions}
          boxed
          triggerClassName="bg-white"
        />

        <SettingsNumberField
          control={control}
          name="minBundleSavingPercent"
          label={copy.minSavingLabel}
          suffix={copy.minSavingSuffix}
          boxed
        />
      </div>

      <div className="mt-4">
        <SettingsToggleField
          control={control}
          name="showLiveStockStatus"
          title={copy.stockStatusTitle}
          description={copy.stockStatusDescription}
          className="rounded-lg bg-light-sand/30 p-4"
        />
      </div>
    </SettingsSectionCard>
  );
};
