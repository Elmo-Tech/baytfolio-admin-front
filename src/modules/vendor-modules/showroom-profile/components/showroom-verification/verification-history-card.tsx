import { Badge } from "@/shared/components/ui";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/common";
import { SectionCard } from "../../atoms/section-card";

import { Archive, Calendar, Info } from "lucide-react";

import {
  verificationHistory,
  verificationHistoryTotal,
} from "../../data/verification.data";

import type { VerificationStatus } from "../../types/showroom-profile.types";

interface VerificationHistoryCardProps {
  status: VerificationStatus;
}

export const VerificationHistoryCard = ({
  status,
}: VerificationHistoryCardProps) => {
  if (status === "unverified") {
    return (
      <SectionCard
        icon={Archive}
        title="سجل التوثيق"
        description="سجل فترات التوثيق السابقة للمعرض."
      >
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-border-divider bg-background px-4 py-10 text-center">
          <span className="flex size-11 items-center justify-center rounded-full bg-background">
            <Archive className="size-5 text-text-muted" />
          </span>

          <p className="text-sm font-bold text-text-primary">
            لا يوجد سجل توثيق سابق
          </p>

          <p className="text-xs text-text-secondary">
            عند وجود فترات توثيق سابقة، ستظهر هنا.
          </p>
        </div>
      </SectionCard>
    );
  }

  return (
    <SectionCard
      icon={Archive}
      title="سجل التوثيق"
      description="سجل فترات التوثيق السابقة المكتملة للمعرض."
      badge={`${verificationHistory.length} فترات سابقة`}
      badgeClassName="bg-background text-text-secondary"
    >
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>الفترة</TableHead>
            <TableHead>المبلغ المدفوع</TableHead>
            <TableHead>الحالة</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {verificationHistory.map((record) => (
            <TableRow key={record.id}>
              <TableCell>
                <span className="flex items-center gap-2">
                  <Calendar className="size-4 text-text-muted" />
                  {record.period}
                </span>
              </TableCell>

              <TableCell className="font-bold">
                {record.amount.toLocaleString("en-US")} ج.م
              </TableCell>

              <TableCell>
                <Badge className="bg-muted text-text-secondary">
                  {record.statusLabel}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-divider pt-4">
        <p className="flex items-center gap-1.5 text-xs text-text-secondary">
          <Info className="size-4 min-w-4" />
          يتم أرشفة الفترات المنتهية تلقائيًا بعد اختتام الشهر التعاقدي.
        </p>

        <p className="text-sm font-bold text-text-primary">
          إجمالي المبالغ السابقة:{" "}
          {verificationHistoryTotal.toLocaleString("en-US")} ج.م
        </p>
      </div>
    </SectionCard>
  );
};
