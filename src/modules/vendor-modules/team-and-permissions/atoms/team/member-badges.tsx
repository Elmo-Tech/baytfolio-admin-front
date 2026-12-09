import { Badge } from "@/shared/components/ui";

import {
  memberAvatarClassName,
  memberStatusPresentation,
  roleLabels,
} from "../../constants/team-and-permissions.constants";

import type {
  MemberStatus,
  RoleId,
  TeamMember,
} from "../../types/team-and-permissions.types";

interface MemberAvatarProps {
  member: TeamMember;
}

export const MemberAvatar = ({ member }: MemberAvatarProps) => {
  return (
    <span
      className={`flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold ${memberAvatarClassName[member.roleId]}`}
    >
      {member.initials}
    </span>
  );
};

interface RoleChipProps {
  roleId: RoleId;
}

export const RoleChip = ({ roleId }: RoleChipProps) => {
  return (
    <Badge className="border border-border bg-background text-text-primary">
      {roleLabels[roleId]}
    </Badge>
  );
};

interface MemberStatusBadgeProps {
  status: MemberStatus;
}

export const MemberStatusBadge = ({ status }: MemberStatusBadgeProps) => {
  const presentation = memberStatusPresentation[status];

  return (
    <Badge className={`gap-1.5 ${presentation.className}`}>
      <span className={`size-1.5 rounded-full ${presentation.dotClassName}`} />
      {presentation.label}
    </Badge>
  );
};
