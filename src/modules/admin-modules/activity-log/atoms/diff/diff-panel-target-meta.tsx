import { activityLogCopy } from "../../constants/activity-log.constants";

import type { AuditLogEntry } from "../../types/activity-log.types";

interface DiffPanelTargetMetaProps {
  log: AuditLogEntry;
}

export const DiffPanelTargetMeta = ({ log }: DiffPanelTargetMetaProps) => {
  return (
    <div className="flex items-start justify-between gap-2">
      <dt className="shrink-0 text-text-secondary">
        {activityLogCopy.target}:
      </dt>

      <dd className="text-end font-medium text-primary">{log.targetPath}</dd>
    </div>
  );
};
