import { activityLogCopy } from "../../constants/activity-log.constants";

import type { AuditLogEntry } from "../../types/activity-log.types";

interface DiffPanelEventMetaProps {
  log: AuditLogEntry;
}

export const DiffPanelEventMeta = ({ log }: DiffPanelEventMetaProps) => {
  return (
    <div className="flex items-start justify-between gap-2">
      <dt className="shrink-0 text-text-secondary">{activityLogCopy.event}:</dt>

      <dd className="text-[11px] font-semibold text-accent">{log.eventCode}</dd>
    </div>
  );
};
