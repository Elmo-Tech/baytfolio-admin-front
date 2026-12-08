import { TableCell, TableRow } from "@/shared/components/common";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/components/ui";
import { AvailabilityBadge, StatusBadge } from "../../atoms/rooms/room-badges";

import { MoreVertical } from "lucide-react";

import type { RoomListItem } from "../../types/rooms.types";

interface RoomsTableRowProps {
  room: RoomListItem;
}

export const RoomsTableRow = ({ room }: RoomsTableRowProps) => {
  return (
    <TableRow>
      <TableCell>
        <div className="flex items-center gap-3">
          <img
            src={room.image}
            alt={room.name}
            className="size-12 shrink-0 rounded-lg object-cover"
          />
          <div className="min-w-0">
            <p className="font-bold text-text-primary">{room.name}</p>
            <p className="mt-0.5 text-[11px] text-text-secondary">
              {room.code}
            </p>
          </div>
        </div>
      </TableCell>

      <TableCell>
        <p className="font-medium text-text-primary">{room.category}</p>
        {room.subcategory && (
          <p className="mt-0.5 text-[11px] text-text-secondary">
            {room.subcategory}
          </p>
        )}
      </TableCell>

      <TableCell className="font-bold text-text-primary">
        {room.price} <span className="text-[11px] font-medium">ج.م</span>
      </TableCell>

      <TableCell>
        <AvailabilityBadge availability={room.availability} />
      </TableCell>

      <TableCell>
        <StatusBadge status={room.status} />
      </TableCell>

      <TableCell className="text-text-secondary">{room.updatedAt}</TableCell>

      <TableCell>
        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label={`إجراءات ${room.name}`}
            className="flex size-9 items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-background"
          >
            <MoreVertical className="size-5" />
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
