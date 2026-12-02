import { TabsList, TabsTrigger } from "@/shared/components/ui/tabs";

import { generalSettingsTabs } from "../constants/general-settings.constants";

import type { GeneralSettingsTabKey } from "../types/general-settings.types";

interface GeneralSettingsTabsBarProps {
  activeTab: GeneralSettingsTabKey;
}

export const GeneralSettingsTabsBar = ({
  activeTab,
}: GeneralSettingsTabsBarProps) => {
  return (
    <div className="pb-1">
      <TabsList className="shadow-sm sm:grid-cols-3">
        {generalSettingsTabs.map((tab) => (
          <TabsTrigger
            key={tab.value}
            value={tab.value}
            className="w-full gap-2"
          >
            <tab.icon className="size-4" />

            {tab.label}

            {tab.showActiveDot && activeTab === tab.value && (
              <span className="size-1.5 rounded-full bg-emerald-500" />
            )}
          </TabsTrigger>
        ))}
      </TabsList>
    </div>
  );
};
