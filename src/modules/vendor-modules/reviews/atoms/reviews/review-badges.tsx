import { Badge } from "@/shared/components/ui";

import {
  replyStatusPresentation,
  targetPresentation,
} from "../../constants/reviews.constants";

import type {
  ReviewReplyStatus,
  ReviewTargetType,
} from "../../types/reviews.types";

interface ReplyStatusBadgeProps {
  status: ReviewReplyStatus;
}

export const ReplyStatusBadge = ({ status }: ReplyStatusBadgeProps) => {
  const presentation = replyStatusPresentation[status];

  return (
    <Badge className={`gap-1.5 ${presentation.className}`}>
      <span className={`size-1.5 rounded-full ${presentation.dotClassName}`} />
      {presentation.label}
    </Badge>
  );
};

interface TargetChipProps {
  targetType: ReviewTargetType;
}

export const TargetChip = ({ targetType }: TargetChipProps) => {
  const presentation = targetPresentation[targetType];

  return <Badge className={presentation.className}>{presentation.label}</Badge>;
};
