import { DeliveryMonitorCard } from "./delivery-monitor-card";
import { EmailGatewayCard } from "./email-gateway-card";
import { NotificationEventsTable } from "./notification-events-table";
import { NotificationTemplateCard } from "./notification-template-card";

import type { UseFormReturn } from "react-hook-form";

import { generalSettingsFormIds } from "../../constants/general-settings.constants";

import type { NotificationsSettingsValues } from "../../types/general-settings.types";

interface NotificationsSettingsFormProps {
  form: UseFormReturn<NotificationsSettingsValues>;
  onSaved: () => void;
}

export const NotificationsSettingsForm = ({
  form,
  onSaved,
}: NotificationsSettingsFormProps) => {
  return (
    <form
      id={generalSettingsFormIds.notifications}
      onSubmit={form.handleSubmit(onSaved)}
      className="space-y-4"
    >
      <EmailGatewayCard control={form.control} />

      <NotificationEventsTable />

      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <NotificationTemplateCard control={form.control} />

        <DeliveryMonitorCard />
      </div>
    </form>
  );
};
