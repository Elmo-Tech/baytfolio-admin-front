import { allFilterValue } from "../constants/activity-log.constants";

import type {
  ActivityLogFilters,
  AuditLogEntry,
} from "../types/activity-log.types";

export interface FilterOption {
  value: string;
  label: string;
}

const uniqueValues = (values: string[]): string[] => {
  return [...new Set(values)];
};

export const getModuleOptions = (logs: AuditLogEntry[]): FilterOption[] => {
  return uniqueValues(logs.map((log) => log.module)).map((module) => ({
    value: module,
    label: module,
  }));
};

export const getActionOptions = (logs: AuditLogEntry[]): FilterOption[] => {
  return uniqueValues(logs.map((log) => log.action)).map((action) => ({
    value: action,
    label: action,
  }));
};

export const getAdminOptions = (logs: AuditLogEntry[]): FilterOption[] => {
  return uniqueValues(logs.map((log) => log.admin.name)).map((name) => ({
    value: name,
    label: name,
  }));
};

export const filterActivityLogs = (
  logs: AuditLogEntry[],
  filters: ActivityLogFilters,
): AuditLogEntry[] => {
  const searchValue = filters.search.trim().toLowerCase();

  return logs.filter((log) => {
    const matchesSearch =
      !searchValue ||
      log.id.toLowerCase().includes(searchValue) ||
      log.admin.name.toLowerCase().includes(searchValue) ||
      log.admin.role.toLowerCase().includes(searchValue) ||
      log.summaryTitle.toLowerCase().includes(searchValue) ||
      log.summaryRef.toLowerCase().includes(searchValue) ||
      log.targetLabel.toLowerCase().includes(searchValue) ||
      log.targetPath.toLowerCase().includes(searchValue) ||
      log.ip.toLowerCase().includes(searchValue) ||
      log.eventCode.toLowerCase().includes(searchValue);

    const matchesModule =
      filters.module === allFilterValue || log.module === filters.module;
    const matchesAction =
      filters.action === allFilterValue || log.action === filters.action;
    const matchesAdmin =
      filters.admin === allFilterValue || log.admin.name === filters.admin;

    return matchesSearch && matchesModule && matchesAction && matchesAdmin;
  });
};
