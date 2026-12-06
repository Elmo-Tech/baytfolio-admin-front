import { activityLogCopy } from "../../constants/activity-log.constants";

import type { AuditLogEntry } from "../../types/activity-log.types";

interface DiffPanelExecutorMetaProps {
  log: AuditLogEntry;
}

export const DiffPanelExecutorMeta = ({ log }: DiffPanelExecutorMetaProps) => {
  return (
    <div className="flex items-start justify-between gap-2">
      <dt className="shrink-0 text-text-secondary">
        {activityLogCopy.executor}:
      </dt>

      <dd className="font-semibold text-primary">
        {log.admin.name}{" "}
        <span className="font-medium text-text-secondary">
          ({log.admin.role})
        </span>
      </dd>
    </div>
  );
};
