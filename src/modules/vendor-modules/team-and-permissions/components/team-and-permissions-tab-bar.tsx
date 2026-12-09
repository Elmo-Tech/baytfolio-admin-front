import { TabsList, TabsTrigger } from "@/shared/components/ui";

import { teamTabs } from "../constants/team-and-permissions.constants";

import type { TeamTab } from "../types/team-and-permissions.types";

interface TeamAndPermissionsTabBarProps {
  activeTab: TeamTab;
}

export const TeamAndPermissionsTabBar = ({
  activeTab,
}: TeamAndPermissionsTabBarProps) => {
  return (
    <div className="pb-1">
      <TabsList className="shadow-sm sm:grid-cols-2">
        {teamTabs.map((tab) => (
          <TabsTrigger
            key={tab.value}
            value={tab.value}
            className="w-full gap-2"
          >
            <tab.icon className="size-4" />

            {tab.label}

            {tab.value === activeTab && (
              <span className="size-1.5 rounded-full bg-emerald-500" />
            )}
          </TabsTrigger>
        ))}
      </TabsList>
    </div>
  );
};
