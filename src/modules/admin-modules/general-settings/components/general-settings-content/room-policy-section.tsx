import { SettingsNumberField } from "../../atoms/settings-number-field";
import { SettingsSectionCard } from "../../atoms/settings-section-card";
import { SettingsToggleField } from "../../atoms/settings-toggle-field";

import type { Control } from "react-hook-form";

import { contentCopy } from "../../constants/general-settings.constants";
import {
  sectionPresentation,
  togglePresentation,
} from "../../constants/general-settings.presentation";

import type { ContentSettingsValues } from "../../types/general-settings.types";

interface RoomPolicySectionProps {
  control: Control<ContentSettingsValues>;
}

const toggleRowClassName = "rounded-lg bg-light-sand/30 p-4";

export const RoomPolicySection = ({ control }: RoomPolicySectionProps) => {
  const copy = contentCopy.roomPolicy;
  const presentation = sectionPresentation.roomPolicy;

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
          name="minRoomImages"
          label={copy.minImagesLabel}
          helper={copy.minImagesHelper}
          suffix={copy.minImagesSuffix}
          boxed
        />

        <SettingsNumberField
          control={control}
          name="maxRoomImages"
          label={copy.maxImagesLabel}
          helper={copy.maxImagesHelper}
          suffix={copy.maxImagesSuffix}
          boxed
        />
      </div>

      <div className="mt-4 space-y-3">
        <SettingsToggleField
          control={control}
          name="requireItemPricing"
          title={copy.itemPricingTitle}
          description={copy.itemPricingDescription}
          icon={togglePresentation.requireItemPricing.icon}
          className={toggleRowClassName}
        />

        <SettingsToggleField
          control={control}
          name="requireProductDimensions"
          title={copy.dimensionsTitle}
          description={copy.dimensionsDescription}
          icon={togglePresentation.requireProductDimensions.icon}
          className={toggleRowClassName}
        />
      </div>

      <div className="mt-4">
        <SettingsNumberField
          control={control}
          name="minRoomDescriptionLength"
          label={copy.descriptionLengthLabel}
          helper={copy.descriptionLengthHelper}
          suffix={copy.descriptionLengthSuffix}
          boxed
        />
      </div>
    </SettingsSectionCard>
  );
};
