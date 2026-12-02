import { PlatformIdentitySection } from "./platform-identity-section";
import { PlatformJoiningSection } from "./platform-joining-section";

import type { UseFormReturn } from "react-hook-form";

import { generalSettingsFormIds } from "../../constants/general-settings.constants";

import type { PlatformSettingsValues } from "../../types/general-settings.types";

interface PlatformSettingsFormProps {
  form: UseFormReturn<PlatformSettingsValues>;
  onSaved: () => void;
}

export const PlatformSettingsForm = ({
  form,
  onSaved,
}: PlatformSettingsFormProps) => {
  return (
    <form
      id={generalSettingsFormIds.platform}
      onSubmit={form.handleSubmit(onSaved)}
      className="space-y-4"
    >
      <PlatformIdentitySection control={form.control} />

      <PlatformJoiningSection control={form.control} />
    </form>
  );
};
