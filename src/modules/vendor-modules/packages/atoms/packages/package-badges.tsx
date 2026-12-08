import { Badge } from "@/shared/components/ui";

import { statusPresentation } from "../../constants/packages.constants";

import type { PackageStatus } from "../../types/packages.types";

interface StatusBadgeProps {
  status: PackageStatus;
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  const presentation = statusPresentation[status];

  return (
    <Badge className={`gap-1.5 ${presentation.className}`}>
      <span className={`size-1.5 rounded-full ${presentation.dotClassName}`} />
      {presentation.label}
    </Badge>
  );
};
