import { ShieldCheck } from "lucide-react";

import { activityLogCopy } from "../../constants/activity-log.constants";

import type { AuditLogEntry } from "../../types/activity-log.types";

interface ActivityLogMetaTargetProps {
  log: AuditLogEntry;
}

export const ActivityLogMetaTarget = ({ log }: ActivityLogMetaTargetProps) => {
  return (
    <div>
      <p className="flex items-center gap-1.5 text-[11px] text-text-seondary">
        <ShieldCheck className="size-3.5" />
        {activityLogCopy.metaTarget}
      </p>

      <p className="mt-1.5 text-start text-sm font-bold text-primary">
        {log.targetLabel}
      </p>

      <p className="text-[11px] text-text-secondary">
        {log.module} • <span dir="ltr">{log.summaryRef}</span>
      </p>
    </div>
  );
};
