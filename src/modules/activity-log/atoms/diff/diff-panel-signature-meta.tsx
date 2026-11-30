import { activityLogCopy } from "../../constants/activity-log.constants";

import type { AuditLogEntry } from "../../types/activity-log.types";

interface DiffPanelSignatureMetaProps {
  log: AuditLogEntry;
}

export const DiffPanelSignatureMeta = ({
  log,
}: DiffPanelSignatureMetaProps) => {
  return (
    <div className="flex items-start justify-between gap-2">
      <dt className="shrink-0 text-text-secondary">
        {activityLogCopy.signature}:
      </dt>

      <span className="text-[11px] text-text-secondary line-clamp-1">
        {log.signature}
      </span>
    </div>
  );
};
