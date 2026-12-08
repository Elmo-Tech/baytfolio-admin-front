import { Link } from "react-router";
import { BtnV2 } from "@/shared/components/common";
import { Progress } from "@/shared/components/ui";

import { Plus } from "lucide-react";

import { createRoomRoute } from "../../constants/rooms.constants";
import { roomsCapacity } from "../../data/rooms.data";

export const RoomsHeaderActions = () => {
  const capacityPercentage = (roomsCapacity.used / roomsCapacity.total) * 100;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="min-w-44 rounded-xl border border-border bg-white px-4 py-2.5">
        <div className="flex items-center justify-between gap-4 text-xs">
          <span className="font-medium text-text-secondary">
            السعة المستهلكة
          </span>
          <span className="font-bold text-text-primary">
            {roomsCapacity.used} / {roomsCapacity.total}
          </span>
        </div>
        <Progress value={capacityPercentage} className="mt-2" />
      </div>

      <BtnV2 asChild>
        <Link to={createRoomRoute}>
          <Plus className="size-4" />
          إضافة غرفة
        </Link>
      </BtnV2>
    </div>
  );
};
