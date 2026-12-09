import { BtnV2, TableCell, TableRow } from "@/shared/components/common";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/components/ui";
import {
  MemberAvatar,
  MemberStatusBadge,
  RoleChip,
} from "../../atoms/team/member-badges";

import { MoreVertical } from "lucide-react";

import type { TeamMember } from "../../types/team-and-permissions.types";

interface TeamTableRowProps {
  member: TeamMember;
}

export const TeamTableRow = ({ member }: TeamTableRowProps) => {
  const isDisabled = member.status === "disabled";
  const isPending = member.status === "pending";

  return (
    <TableRow className={isDisabled ? "opacity-60" : undefined}>
      <TableCell className="min-w-64 whitespace-normal">
        <div className="flex items-center gap-3">
          <MemberAvatar member={member} />
          <div className="min-w-0">
            <p className="flex items-center gap-2 font-bold text-text-primary">
              <span className="truncate">{member.name}</span>
              {member.isCurrentUser && (
                <span className="rounded-md bg-muted px-1.5 py-0.5 text-[11px] font-medium text-text-secondary">
                  أنت
                </span>
              )}
            </p>
            <p className="truncate text-xs text-text-secondary">
              {member.email}
            </p>
          </div>
        </div>
      </TableCell>

      <TableCell>
        <RoleChip roleId={member.roleId} />
      </TableCell>

      <TableCell>
        <MemberStatusBadge status={member.status} />
      </TableCell>

      <TableCell className="text-text-secondary">{member.addedDate}</TableCell>

      <TableCell>
        {member.isCurrentUser ? (
          <span className="text-text-secondary">—</span>
        ) : (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <BtnV2
                type="button"
                variant="none"
                aria-label={`إجراءات العضو ${member.name}`}
                className="size-9! rounded-lg text-text-secondary hover:bg-background"
              >
                <MoreVertical className="size-5" />
              </BtnV2>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>تعديل الدور</DropdownMenuItem>
              {isPending ? (
                <DropdownMenuItem>إعادة إرسال الدعوة</DropdownMenuItem>
              ) : (
                <DropdownMenuItem>
                  {isDisabled ? "إعادة تفعيل العضو" : "تعطيل العضو"}
                </DropdownMenuItem>
              )}
              <DropdownMenuItem variant="destructive">
                حذف العضو
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </TableCell>
    </TableRow>
  );
};
