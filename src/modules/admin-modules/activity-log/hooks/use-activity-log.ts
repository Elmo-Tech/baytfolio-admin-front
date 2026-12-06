import { useMemo, useState } from "react";
import { useQueryStates } from "nuqs";

import { activityLogPageSize } from "../constants/activity-log.constants";
import { activityLogEntries } from "../data/activity-log.data";

import { exportActivityLogsCsv } from "../utils/activity-log-export";
import { activityLogParams } from "../utils/activity-log-params";
import {
  filterActivityLogs,
  getActionOptions,
  getAdminOptions,
  getModuleOptions,
} from "../utils/activity-log-view";

import type { AuditLogEntry } from "../types/activity-log.types";

export function useActivityLog() {
  const [{ page, search, module, action, admin }, setParams] =
    useQueryStates(activityLogParams);

  const [selectedLogId, setSelectedLogId] = useState<string>(
    activityLogEntries[0]?.id ?? "",
  );
  const [dialogLog, setDialogLog] = useState<AuditLogEntry | null>(null);

  const moduleOptions = useMemo(() => getModuleOptions(activityLogEntries), []);
  const actionOptions = useMemo(() => getActionOptions(activityLogEntries), []);
  const adminOptions = useMemo(() => getAdminOptions(activityLogEntries), []);

  const filteredLogs = useMemo(
    () =>
      filterActivityLogs(activityLogEntries, {
        search,
        module,
        action,
        admin,
      }),
    [search, module, action, admin],
  );

  const totalPages = Math.ceil(filteredLogs.length / activityLogPageSize);
  const currentPage = page;
  const paginatedLogs = filteredLogs.slice(
    (currentPage - 1) * activityLogPageSize,
    currentPage * activityLogPageSize,
  );

  const selectedLog =
    filteredLogs.find((log) => log.id === selectedLogId) ??
    filteredLogs[0] ??
    activityLogEntries[0];

  const resetFilters = () => {
    void setParams({
      search: "",
      module: "all",
      action: "all",
      admin: "all",
      page: 1,
    });
    setSelectedLogId(activityLogEntries[0]?.id ?? "");
  };

  return {
    search,
    module,
    action,
    admin,
    moduleOptions,
    actionOptions,
    adminOptions,
    currentPage,
    totalPages,
    totalItems: filteredLogs.length,
    pageSize: activityLogPageSize,
    paginatedLogs,
    selectedLog,
    dialogLog,
    onSearchChange: (value: string) =>
      void setParams({ search: value, page: 1 }),
    onModuleChange: (value: string) =>
      void setParams({ module: value, page: 1 }),
    onActionChange: (value: string) =>
      void setParams({ action: value, page: 1 }),
    onAdminChange: (value: string) => void setParams({ admin: value, page: 1 }),
    onPageChange: (nextPage: number) => void setParams({ page: nextPage }),
    onResetFilters: resetFilters,
    onRefresh: resetFilters,
    onExportCsv: () => exportActivityLogsCsv(filteredLogs),
    onSelectLog: (log: AuditLogEntry) => setSelectedLogId(log.id),
    onOpenLogDetails: (log: AuditLogEntry) => {
      setSelectedLogId(log.id);
      setDialogLog(log);
    },
    onCloseLogDetails: () => setDialogLog(null),
  };
}
