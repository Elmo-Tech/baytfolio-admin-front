import { Badge } from "@/shared/components/ui";

import {
  itemTypePresentation,
  requestStatusPresentation,
} from "../../constants/promotions.constants";

import type {
  PromotionItemType,
  PromotionRequestStatus,
} from "../../types/promotions.types";

interface ItemTypeChipProps {
  itemType: PromotionItemType;
}

export const ItemTypeChip = ({ itemType }: ItemTypeChipProps) => {
  const presentation = itemTypePresentation[itemType];

  return <Badge className={presentation.className}>{presentation.label}</Badge>;
};

interface RequestStatusBadgeProps {
  status: PromotionRequestStatus;
}

export const RequestStatusBadge = ({ status }: RequestStatusBadgeProps) => {
  const presentation = requestStatusPresentation[status];

  return (
    <Badge className={`gap-1.5 ${presentation.className}`}>
      <span className={`size-1.5 rounded-full ${presentation.dotClassName}`} />
      {presentation.label}
    </Badge>
  );
};
