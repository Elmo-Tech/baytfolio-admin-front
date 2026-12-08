import { BtnV2 } from "@/shared/components/common";
import { StatusBadge } from "../packages/package-badges";

import { X } from "lucide-react";

import type { PackageRoomItem } from "../../types/packages.types";

interface PackageRoomRowProps {
  room: PackageRoomItem;
  removable?: boolean;
}

export const PackageRoomRow = ({
  room,
  removable = false,
}: PackageRoomRowProps) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl border border-border-divider bg-background px-4 py-3">
      <div className="flex items-center gap-2">
        <img
          src={room.image}
          alt={room.name}
          className="size-12 shrink-0 rounded-lg object-cover"
        />

        <div className="flex-1">
          <p className="font-bold text-text-primary">{room.name}</p>
          <p className="mt-0.5 text-[11px] text-text-secondary">
            SKU: {room.sku}
          </p>
        </div>
      </div>

      <div className="flex items-center max-sm:justify-end gap-2">
        <StatusBadge status={room.status} />

        <p className="font-bold text-text-primary">
          {room.price} <span className="text-[11px] font-medium">ج.م</span>
        </p>

        {removable && (
          <BtnV2
            type="button"
            variant="none"
            aria-label={`إزالة ${room.name}`}
            className="size-9! rounded-lg text-text-secondary hover:bg-white hover:text-destructive"
          >
            <X className="size-4" />
          </BtnV2>
        )}
      </div>
    </div>
  );
};
