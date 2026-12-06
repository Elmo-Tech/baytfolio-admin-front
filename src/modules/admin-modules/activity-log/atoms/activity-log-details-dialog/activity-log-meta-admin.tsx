import { activityLogCopy } from "../../constants/activity-log.constants";

import type { AuditLogEntry } from "../../types/activity-log.types";

interface ActivityLogMetaAdminProps {
  log: AuditLogEntry;
}

export const ActivityLogMetaAdmin = ({ log }: ActivityLogMetaAdminProps) => {
  return (
    <div>
      <p className="text-[11px] text-text-secondart">
        {activityLogCopy.metaAdmin}
      </p>

      <div className="mt-1.5 flex items-center gap-2">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
          {log.admin.initials}
        </span>

        <div>
          <p className="text-sm font-bold text-primary">{log.admin.name}</p>

          <p className="text-start text-[11px] text-text-secondary">
            {log.admin.role}
          </p>
        </div>
      </div>
    </div>
  );
};
