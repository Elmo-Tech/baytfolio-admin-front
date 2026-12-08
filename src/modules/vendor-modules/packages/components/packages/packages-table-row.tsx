import { BtnV2, TableCell, TableRow } from "@/shared/components/common";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/components/ui";
import { StatusBadge } from "../../atoms/packages/package-badges";

import { MoreVertical } from "lucide-react";

import type { PackageListItem } from "../../types/packages.types";

interface PackagesTableRowProps {
  packageItem: PackageListItem;
}

export const PackagesTableRow = ({ packageItem }: PackagesTableRowProps) => {
  return (
    <TableRow>
      <TableCell>
        <div className="flex items-center gap-3">
          <img
            src={packageItem.image}
            alt={packageItem.name}
            className="size-12 shrink-0 rounded-lg object-cover"
          />
          <div className="min-w-0">
            <p className="font-bold text-text-primary">{packageItem.name}</p>
            <p className="mt-0.5 text-[11px] text-text-secondary">
              {packageItem.code}
            </p>
          </div>
        </div>
      </TableCell>

      <TableCell className="text-text-secondary">
        {packageItem.roomsCount} غرف
      </TableCell>

      <TableCell className="font-bold text-text-primary">
        {packageItem.price} <span className="text-[11px] font-medium">ج.م</span>
      </TableCell>

      <TableCell>
        <StatusBadge status={packageItem.status} />
      </TableCell>

      <TableCell className="text-text-secondary">
        {packageItem.updatedAt}
      </TableCell>

      <TableCell>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <BtnV2
              type="button"
              variant="none"
              aria-label={`إجراءات ${packageItem.name}`}
              className="size-9! rounded-lg text-text-secondary hover:bg-background"
            >
              <MoreVertical className="size-5" />
            </BtnV2>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>تعديل</DropdownMenuItem>
            <DropdownMenuItem>نشر أو إلغاء النشر</DropdownMenuItem>
            <DropdownMenuItem variant="destructive">حذف</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
};
