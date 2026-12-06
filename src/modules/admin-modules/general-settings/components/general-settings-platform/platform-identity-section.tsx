import { SettingsSectionCard } from "../../atoms/settings-section-card";
import { SettingsSelectField } from "../../atoms/settings-select-field";
import { SettingsTextField } from "../../atoms/settings-text-field";

import { Mail } from "lucide-react";

import type { Control } from "react-hook-form";

import { platformCopy } from "../../constants/general-settings.constants";
import { sectionPresentation } from "../../constants/general-settings.presentation";
import {
  currencyOptions,
  languageOptions,
} from "../../data/platform-settings.data";

import type { PlatformSettingsValues } from "../../types/general-settings.types";

interface PlatformIdentitySectionProps {
  control: Control<PlatformSettingsValues>;
}

const LangChip = ({ label }: { label: string }) => (
  <span className="rounded border border-border bg-light-sand/40 px-2 py-0.5 text-[11px] font-bold text-text-secondary">
    {label}
  </span>
);

export const PlatformIdentitySection = ({
  control,
}: PlatformIdentitySectionProps) => {
  const copy = platformCopy.identity;
  const presentation = sectionPresentation.identity;

  return (
    <SettingsSectionCard
      icon={presentation.icon}
      title={copy.title}
      description={copy.description}
      badge={copy.badge}
      badgeClassName={presentation.badgeClassName}
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        <SettingsTextField
          control={control}
          name="platformNameAr"
          label={copy.nameArLabel}
          helper={copy.nameArHelper}
          startAddon={<LangChip label="AR" />}
        />

        <SettingsTextField
          control={control}
          name="platformNameEn"
          label={copy.nameEnLabel}
          helper={copy.nameEnHelper}
          startAddon={<LangChip label="EN" />}
        />

        <SettingsTextField
          control={control}
          name="officialEmail"
          label={copy.emailLabel}
          helper={copy.emailHelper}
          type="email"
          startAddon={<Mail className="size-4 text-text-secondary" />}
        />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        <SettingsSelectField
          control={control}
          name="defaultCurrency"
          label={copy.currencyLabel}
          helper={copy.currencyHelper}
          options={currencyOptions}
        />

        <SettingsSelectField
          control={control}
          name="defaultLanguage"
          label={copy.languageLabel}
          helper={copy.languageHelper}
          options={languageOptions}
        />
      </div>
    </SettingsSectionCard>
  );
};
