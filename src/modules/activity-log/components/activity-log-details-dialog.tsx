import { Dialog, DialogContent, DialogHeader } from "@/shared/components/ui";

import { DiffStateBox } from "../atoms/diff/diff-state-box";
import { ActivityLogDetailsDialogHeader } from "../atoms/activity-log-details-dialog/activity-log-details-dialog-header";
import { ActivityLogMetaAdmin } from "../atoms/activity-log-details-dialog/activity-log-meta-admin";
import { ActivityLogMetaIpSession } from "../atoms/activity-log-details-dialog/activity-log-meta-ip-session";
import { ActivityLogMetaTarget } from "../atoms/activity-log-details-dialog/activity-log-meta-target";
import { ActivityLogMetaTimestamp } from "../atoms/activity-log-details-dialog/activity-log-meta-timestamp";

import { Code2 } from "lucide-react";

import { activityLogCopy } from "../constants/activity-log.constants";

import type { AuditLogEntry } from "../types/activity-log.types";

interface ActivityLogDetailsDialogProps {
  log: AuditLogEntry | null;
  onClose: () => void;
}

export const ActivityLogDetailsDialog = ({
  log,
  onClose,
}: ActivityLogDetailsDialogProps) => {
  return (
    <Dialog
      open={log !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-h-[90dvh] gap-0 overflow-y-auto border-border p-0 sm:max-w-[92%] xl:max-w-6xl">
        {log && (
          <>
            {/* Header */}
            <DialogHeader>
              <ActivityLogDetailsDialogHeader log={log} />
            </DialogHeader>

            {/* Meta strip */}
            <div className="grid grid-cols-1 gap-x-3 gap-y-6 bg-background/60 px-5 py-4 sm:grid-cols-2 lg:grid-cols-4">
              <ActivityLogMetaAdmin log={log} />

              <ActivityLogMetaIpSession log={log} />

              <ActivityLogMetaTimestamp log={log} />

              <ActivityLogMetaTarget log={log} />
            </div>

            {/* Diff viewer */}
            <div className="p-5">
              <h3 className="flex items-center gap-2 text-sm font-bold text-primary">
                <Code2 className="size-4 min-w-4 text-text-secondary" />
                {activityLogCopy.diffViewerTitle}
              </h3>

              <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-2">
                <DiffStateBox
                  title={activityLogCopy.previousState}
                  revision={log.previousRevision}
                  variant="previous"
                  state={log.previousState}
                  compareTo={log.newState}
                  showSigns
                />

                <DiffStateBox
                  title={activityLogCopy.newState}
                  revision={log.newRevision}
                  variant="new"
                  state={log.newState}
                  compareTo={log.previousState}
                  showSigns
                />
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};
