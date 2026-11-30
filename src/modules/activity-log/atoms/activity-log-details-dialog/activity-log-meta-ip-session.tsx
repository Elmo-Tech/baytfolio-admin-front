import { RadioTower } from "lucide-react";

import { activityLogCopy } from "../../constants/activity-log.constants";

import type { AuditLogEntry } from "../../types/activity-log.types";

interface ActivityLogMetaIpSessionProps {
  log: AuditLogEntry;
}

export const ActivityLogMetaIpSession = ({
  log,
}: ActivityLogMetaIpSessionProps) => {
  return (
    <div>
      <p className="flex items-center gap-1.5 text-[11px] text-text-secondary">
        <RadioTower className="size-3.5" />
        {activityLogCopy.metaIpSession}
      </p>

      <p className="mt-1.5 text-start text-sm font-bold text-primary">
        {log.ip}
      </p>

      <p className="text-[11px] text-status-active-fg">
        {log.location} • {log.sessionDetail}
      </p>
    </div>
  );
};
