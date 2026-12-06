import { ActivityLogDetailsDialog } from "../components/activity-log-details-dialog";
import { ActivityLogDiffPanel } from "../components/activity-log-diff-panel";
import { ActivityLogFilters } from "../components/activity-log-filters";
import { ActivityLogHeader } from "../components/activity-log-header";
import { ActivityLogStats } from "../components/activity-log-stats";
import { ActivityLogTable } from "../components/activity-log-table";

import { useActivityLog } from "../hooks/use-activity-log";

export const ActivityLogPage = () => {
  const activityLog = useActivityLog();
  const { selectedLog } = activityLog;

  return (
    <div className="activity-log-page space-y-4">
      <ActivityLogHeader
        onExportCsv={activityLog.onExportCsv}
        onRefresh={activityLog.onRefresh}
        exportDisabled={activityLog.totalItems === 0}
      />

      <ActivityLogStats />

      <ActivityLogFilters
        search={activityLog.search}
        module={activityLog.module}
        action={activityLog.action}
        admin={activityLog.admin}
        moduleOptions={activityLog.moduleOptions}
        actionOptions={activityLog.actionOptions}
        adminOptions={activityLog.adminOptions}
        onSearchChange={activityLog.onSearchChange}
        onModuleChange={activityLog.onModuleChange}
        onActionChange={activityLog.onActionChange}
        onAdminChange={activityLog.onAdminChange}
        onResetFilters={activityLog.onResetFilters}
      />

      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
        <ActivityLogTable
          logs={activityLog.paginatedLogs}
          totalItems={activityLog.totalItems}
          currentPage={activityLog.currentPage}
          totalPages={activityLog.totalPages}
          pageSize={activityLog.pageSize}
          selectedLogId={selectedLog?.id ?? ""}
          onPageChange={activityLog.onPageChange}
          onSelectLog={activityLog.onSelectLog}
          onOpenLogDetails={activityLog.onOpenLogDetails}
        />

        {selectedLog && <ActivityLogDiffPanel log={selectedLog} />}
      </div>

      <ActivityLogDetailsDialog
        log={activityLog.dialogLog}
        onClose={activityLog.onCloseLogDetails}
      />
    </div>
  );
};
