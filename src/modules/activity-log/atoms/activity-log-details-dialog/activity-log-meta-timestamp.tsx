import { Clock3 } from "lucide-react";

import { activityLogCopy } from "../../constants/activity-log.constants";

import type { AuditLogEntry } from "../../types/activity-log.types";

interface ActivityLogMetaTimestampProps {
  log: AuditLogEntry;
}

export const ActivityLogMetaTimestamp = ({
  log,
}: ActivityLogMetaTimestampProps) => {
  return (
    <div>
      <p className="flex items-center gap-1.5 text-[11px] text-text-seondary">
        <Clock3 className="size-3.5" />
        {activityLogCopy.metaTimestamp}
      </p>

      <p className="mt-1.5 text-start text-sm font-bold text-primary">
        {log.time}
      </p>

      <p className="text-[11px] text-text-secondary">
        {activityLogCopy.dialogDate}
      </p>
    </div>
  );
};
