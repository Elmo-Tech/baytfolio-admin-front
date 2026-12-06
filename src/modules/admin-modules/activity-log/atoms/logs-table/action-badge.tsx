import { Badge } from "@/shared/components/ui";

import {
  actionStyles,
  defaultActionStyle,
} from "../../constants/activity-log.constants";

interface ActionBadgeProps {
  action: string;
}

export const ActionBadge = ({ action }: ActionBadgeProps) => {
  return (
    <Badge
      variant="outline"
      className={`whitespace-nowrap border-transparent px-2.5 py-1 text-xs font-medium ${actionStyles[action] ?? defaultActionStyle}`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {action}
    </Badge>
  );
};
