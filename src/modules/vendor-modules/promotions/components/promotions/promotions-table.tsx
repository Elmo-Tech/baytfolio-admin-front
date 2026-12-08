import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/common";
import { PromotionsTableRow } from "./promotions-table-row";

import { ArrowUpDown } from "lucide-react";

import { promotionRequests } from "../../data/promotions.data";

interface PromotionsTableProps {
  onOpenRequest: (requestId: number) => void;
}

export const PromotionsTable = ({ onOpenRequest }: PromotionsTableProps) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>العنصر المراد ترويجه</TableHead>
          <TableHead>نوع العنصر</TableHead>
          <TableHead>حالة الطلب</TableHead>
          <TableHead>
            <span className="flex items-center gap-1">
              تاريخ الطلب
              <ArrowUpDown className="size-3.5" />
            </span>
          </TableHead>
          <TableHead>الإجراءات</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {promotionRequests.map((request) => (
          <PromotionsTableRow
            key={request.id}
            request={request}
            onOpenRequest={onOpenRequest}
          />
        ))}
      </TableBody>
    </Table>
  );
};
