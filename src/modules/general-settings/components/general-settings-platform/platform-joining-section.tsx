import { SettingsNumberField } from "../../atoms/settings-number-field";
import { SettingsSectionCard } from "../../atoms/settings-section-card";
import { SettingsToggleField } from "../../atoms/settings-toggle-field";

import type { Control } from "react-hook-form";

import { platformCopy } from "../../constants/general-settings.constants";
import {
  sectionPresentation,
  togglePresentation,
} from "../../constants/general-settings.presentation";

import type { PlatformSettingsValues } from "../../types/general-settings.types";

interface PlatformJoiningSectionProps {
  control: Control<PlatformSettingsValues>;
}

export const PlatformJoiningSection = ({
  control,
}: PlatformJoiningSectionProps) => {
  const copy = platformCopy.joining;
  const presentation = sectionPresentation.joining;

  return (
    <SettingsSectionCard
      icon={presentation.icon}
      title={copy.title}
      description={copy.description}
      badge={copy.badge}
      badgeClassName={presentation.badgeClassName}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <SettingsNumberField
          control={control}
          name="contractDurationMonths"
          label={copy.contractDurationLabel}
          helper={copy.contractDurationHelper}
          suffix={copy.contractDurationSuffix}
          boxed
        />

        <SettingsNumberField
          control={control}
          name="renewalReminderDays"
          label={copy.renewalReminderLabel}
          helper={copy.renewalReminderHelper}
          suffix={copy.renewalReminderSuffix}
          boxed
        />

        <SettingsNumberField
          control={control}
          name="dailyPromotionPrice"
          label={copy.promotionPriceLabel}
          helper={copy.promotionPriceHelper}
          suffix={copy.promotionPriceSuffix}
          boxed
        />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <SettingsToggleField
          control={control}
          name="requireAdminReview"
          title={copy.adminReviewTitle}
          description={copy.adminReviewDescription}
          icon={togglePresentation.requireAdminReview.icon}
          footnote={
            <p className="mt-3 text-left text-[11px] font-medium text-emerald-600">
              {copy.adminReviewFootnote}
            </p>
          }
        />

        <SettingsToggleField
          control={control}
          name="acceptWebJoinRequests"
          title={copy.webJoinTitle}
          description={copy.webJoinDescription}
          icon={togglePresentation.acceptWebJoinRequests.icon}
          footnote={
            <p className="mt-3 text-[11px] text-text-secondary">
              {copy.webJoinFootnote}
            </p>
          }
        />
      </div>
    </SettingsSectionCard>
  );
};
