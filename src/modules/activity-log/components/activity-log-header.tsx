import { BtnV2, PagesHeading } from "@/shared/components/common";

import { Download, RefreshCw } from "lucide-react";

import { activityLogCopy } from "../constants/activity-log.constants";

interface ActivityLogHeaderProps {
  onExportCsv: () => void;
  onRefresh: () => void;
  exportDisabled: boolean;
}

export const ActivityLogHeader = ({
  onExportCsv,
  onRefresh,
  exportDisabled,
}: ActivityLogHeaderProps) => {
  return (
    <PagesHeading
      title={activityLogCopy.pageTitle}
      description={activityLogCopy.pageDescription}
    >
      <div className="flex xl:flex-wrap items-center gap-2">
        <BtnV2
          type="button"
          variant={"white"}
          onClick={onExportCsv}
          disabled={exportDisabled}
        >
          <Download className="size-4" />
          {activityLogCopy.exportCsv}
        </BtnV2>

        <BtnV2 type="button" onClick={onRefresh}>
          <RefreshCw className="size-4" />
          {activityLogCopy.refresh}
        </BtnV2>
      </div>
    </PagesHeading>
  );
};
