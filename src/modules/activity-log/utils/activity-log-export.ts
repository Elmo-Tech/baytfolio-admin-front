import type { AuditLogEntry } from "../types/activity-log.types";

const CSV_HEADERS = [
  "Log ID",
  "Time",
  "Admin",
  "Role",
  "Action",
  "Event",
  "Module",
  "Summary",
  "Reference",
  "IP",
  "Source",
  "Signature",
];

function escapeCsvValue(value: string) {
  return `"${value.replace(/"/g, '""')}"`;
}

export function exportActivityLogsCsv(logs: AuditLogEntry[]) {
  const rows = logs.map((log) => [
    log.id,
    log.time,
    log.admin.name,
    log.admin.role,
    log.action,
    log.eventCode,
    log.module,
    log.summaryTitle,
    log.summaryRef,
    log.ip,
    log.source,
    log.signature,
  ]);

  const csvContent = [
    CSV_HEADERS.map(escapeCsvValue).join(","),
    ...rows.map((row) => row.map(escapeCsvValue).join(",")),
  ].join("\r\n");

  const blob = new Blob(["\uFEFF", csvContent], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "baytfolio-activity-log.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
