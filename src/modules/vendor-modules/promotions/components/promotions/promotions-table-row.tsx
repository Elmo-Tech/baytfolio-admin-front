import { BtnV2, TableCell, TableRow } from "@/shared/components/common";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/components/ui";
import {
  ItemTypeChip,
  RequestStatusBadge,
} from "../../atoms/promotions/promotion-badges";

import { MoreVertical } from "lucide-react";

import type { PromotionRequest } from "../../types/promotions.types";

interface PromotionsTableRowProps {
  request: PromotionRequest;
  onOpenRequest: (requestId: number) => void;
}

export const PromotionsTableRow = ({
  request,
  onOpenRequest,
}: PromotionsTableRowProps) => {
  return (
    <TableRow>
      <TableCell className="min-w-64 whitespace-normal">
        <div className="flex items-center gap-3">
          <img
            src={request.itemImage}
            alt={request.itemName}
            className="size-12 shrink-0 rounded-xl object-cover"
          />
          <div className="min-w-0">
            <p className="truncate font-bold text-text-primary">
              {request.itemName}
            </p>
            <p className="text-xs text-text-secondary">{request.itemCode}</p>
          </div>
        </div>
      </TableCell>

      <TableCell>
        <ItemTypeChip itemType={request.itemType} />
      </TableCell>

      <TableCell>
        <RequestStatusBadge status={request.status} />
      </TableCell>

      <TableCell className="text-text-secondary">
        {request.submittedDate}
      </TableCell>

      <TableCell>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <BtnV2
              type="button"
              variant="none"
              aria-label={`إجراءات طلب ترويج ${request.itemName}`}
              className="size-9! rounded-lg text-text-secondary hover:bg-background"
            >
              <MoreVertical className="size-5" />
            </BtnV2>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => onOpenRequest(request.id)}>
              عرض التفاصيل
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
};
