import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  SharedPagination,
} from "@/shared/components/common";
import { ActivityLogTableRow } from "./activity-log-table-row";

import { ScrollText } from "lucide-react";

import { activityLogCopy } from "../constants/activity-log.constants";

import type { AuditLogEntry } from "../types/activity-log.types";

interface ActivityLogTableProps {
  logs: AuditLogEntry[];
  totalItems: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
  selectedLogId: string;
  onPageChange: (page: number) => void;
  onSelectLog: (log: AuditLogEntry) => void;
  onOpenLogDetails: (log: AuditLogEntry) => void;
}

export const ActivityLogTable = ({
  logs,
  totalItems,
  currentPage,
  pageSize,
  selectedLogId,
  onPageChange,
  onSelectLog,
  onOpenLogDetails,
}: ActivityLogTableProps) => {
  return (
    <section className="min-w-0">
      {/* Card header */}
      <div className="bg-card rounded-md border border-border flex flex-wrap items-center justify-between gap-2 p-4 mb-4">
        <h2 className="flex items-center gap-2 text-base font-bold text-primary">
          <ScrollText className="size-5 text-text-secondary" />
          {activityLogCopy.tableTitle}
        </h2>
      </div>

      <Table className="min-w-225">
        <TableHeader>
          <TableRow>
            <TableHead className="ps-4">الوقت والتاريخ</TableHead>
            <TableHead>المشرف المسؤول</TableHead>
            <TableHead>الإجراء والحالة</TableHead>
            <TableHead>الموديول</TableHead>
            <TableHead>ملخص العملية والكيان</TableHead>
            <TableHead>العميل والمصدر (IP)</TableHead>
            <TableHead className="text-center">التفاصيل</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {logs.length > 0 ? (
            logs.map((log) => (
              <ActivityLogTableRow
                key={log.id}
                log={log}
                isSelected={log.id === selectedLogId}
                onSelect={onSelectLog}
                onOpenDetails={onOpenLogDetails}
              />
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={7} className="py-10 text-center text-sm">
                {activityLogCopy.emptyState}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <SharedPagination
        paginationLabel="عملية مسجلة"
        currentPage={currentPage}
        totalItems={totalItems}
        pageSize={pageSize}
        onPageChange={onPageChange}
        className="pt-4"
      />
    </section>
  );
};
