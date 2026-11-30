import { BtnV2 } from "@/shared/components/common";
import { DialogTitle } from "@/shared/components/ui";

import { Copy, FileText, Printer } from "lucide-react";

import { activityLogCopy } from "../../constants/activity-log.constants";

import type { AuditLogEntry } from "../../types/activity-log.types";

interface ActivityLogDetailsDialogHeaderProps {
  log: AuditLogEntry;
}

export const ActivityLogDetailsDialogHeader = ({
  log,
}: ActivityLogDetailsDialogHeaderProps) => {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/60 p-5 pb-4">
      <div className="flex items-start gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <FileText className="size-5" />
        </span>

        <div>
          <DialogTitle className="text-base font-bold text-primary">
            {activityLogCopy.dialogTitle}
          </DialogTitle>

          <p className="mt-1 text-xs leading-5 text-text-secondary">
            {log.summaryTitle}{" "}
            <span dir="ltr" className="font-semibold text-accent">
              ({log.eventCode})
            </span>{" "}
            — {activityLogCopy.dialogSubtitleSuffix}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <BtnV2 type="button" size={"lg"} variant={"white"}>
          <Printer className="size-3.5" />
          {activityLogCopy.printExport}
        </BtnV2>

        <BtnV2 type="button" size={"lg"} variant={"white"}>
          <Copy className="size-3.5" />
          {activityLogCopy.copyJson}
        </BtnV2>
      </div>
    </div>
  );
};
