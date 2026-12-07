import { TabsList, TabsTrigger } from "@/shared/components/ui/tabs";

import { showroomTabs } from "../constants/showroom-profile.constants";

import type { ShowroomTabKey } from "../types/showroom-profile.types";

interface ShowroomTabsBarProps {
  activeTab: ShowroomTabKey;
}

export const ShowroomTabsBar = ({ activeTab }: ShowroomTabsBarProps) => {
  return (
    <div className="pb-1">
      <TabsList className="shadow-sm sm:grid-cols-3">
        {showroomTabs.map((tab) => (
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
