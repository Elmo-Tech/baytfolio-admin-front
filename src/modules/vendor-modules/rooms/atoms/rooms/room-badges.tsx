import { Badge } from "@/shared/components/ui";

import {
  availabilityPresentation,
  statusPresentation,
} from "../../constants/rooms.constants";

import type { RoomAvailability, RoomStatus } from "../../types/rooms.types";

interface AvailabilityBadgeProps {
  availability: RoomAvailability;
}

export const AvailabilityBadge = ({ availability }: AvailabilityBadgeProps) => {
  const presentation = availabilityPresentation[availability];

  return (
    <Badge className={`gap-1.5 ${presentation.className}`}>
      <span className={`size-1.5 rounded-full ${presentation.dotClassName}`} />
      {presentation.label}
    </Badge>
  );
};

interface StatusBadgeProps {
  status: RoomStatus;
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  const presentation = statusPresentation[status];

  return <Badge className={presentation.className}>{presentation.label}</Badge>;
};
