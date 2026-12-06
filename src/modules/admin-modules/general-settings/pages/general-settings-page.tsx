import { Tabs, TabsContent } from "@/shared/components/ui/tabs";

import { ContentSettingsForm } from "../components/general-settings-content/content-settings-form";
import { GeneralSettingsTabsBar } from "../components/general-settings-tabs-bar";
import { NotificationsSettingsForm } from "../components/general-settings-notifications/notifications-settings-form";
import { PlatformSettingsForm } from "../components/general-settings-platform/platform-settings-form";

import { GeneralSettingsSaveBar } from "../components/general-settings-savd-bar";

import { useGeneralSettings } from "../hooks/use-general-settings";

export const GeneralSettingsPage = () => {
  const settings = useGeneralSettings();

  return (
    <div className="general-settings-page">
      <Tabs
        value={settings.activeTab}
        onValueChange={settings.onTabChange}
        className="gap-4"
      >
        <GeneralSettingsTabsBar activeTab={settings.activeTab} />

        <TabsContent value="platform">
          <PlatformSettingsForm
            form={settings.platformForm}
            onSaved={settings.onFormSaved("platform")}
          />
        </TabsContent>

        <TabsContent value="content">
          <ContentSettingsForm
            form={settings.contentForm}
            onSaved={settings.onFormSaved("content")}
          />
        </TabsContent>

        <TabsContent value="notifications">
          <NotificationsSettingsForm
            form={settings.notificationsForm}
            onSaved={settings.onFormSaved("notifications")}
          />
        </TabsContent>

        <GeneralSettingsSaveBar
          activeFormId={settings.activeFormId}
          isSaved={settings.savedTab === settings.activeTab}
          onCancelChanges={settings.onCancelChanges}
        />
      </Tabs>
    </div>
  );
};
