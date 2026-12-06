import { Badge } from "@/shared/components/ui";
import { BtnV2, TableCell, TableRow } from "@/shared/components/common";
import { UserIdentityCell } from "../../atoms/users-table/user-identity-cell";
import { UserDialog } from "./user-dialog";

import { Pencil, Power } from "lucide-react";

import {
  teamUserRoleBadgeClasses,
  teamUserRoleLabels,
  teamUserStatusBadgeClasses,
  teamUserStatusLabels,
} from "../../constants/users-and-permissions.constants";

import type { TeamUser } from "../../types/users-and-permissions.types";

interface TeamUsersTableRowProps {
  user: TeamUser;
}

export const TeamUsersTableRow = ({ user }: TeamUsersTableRowProps) => {
  return (
    <TableRow>
      {/* Identity */}
      <TableCell className="min-w-60 ps-4">
        <UserIdentityCell user={user} />
      </TableCell>

      {/* Email */}
      <TableCell>{user.email}</TableCell>

      {/* Role */}
      <TableCell className="text-center">
        <Badge
          variant="outline"
          className={`whitespace-nowrap border-transparent px-3 py-1 font-inter text-[11px] font-medium ${teamUserRoleBadgeClasses[user.role]}`}
        >
          {teamUserRoleLabels[user.role]}
        </Badge>
      </TableCell>

      {/* Status */}
      <TableCell className="text-center">
        <Badge
          variant="outline"
          className={`whitespace-nowrap border-transparent px-3 py-1 text-[11px] font-medium ${teamUserStatusBadgeClasses[user.status]}`}
        >
          {teamUserStatusLabels[user.status]}
        </Badge>
      </TableCell>

      {/* Last Login */}
      <TableCell className="text-[11px]" dir="ltr">
        {user.lastLogin}
      </TableCell>

      {/* Actions */}
      <TableCell>
        <div className="flex items-center justify-center gap-2">
          <UserDialog
            mode={"update"}
            dialogTrigger={
              <BtnV2
                type="button"
                size="sm"
                variant="background"
                aria-label={`تعديل بيانات ${user.name}`}
              >
                <Pencil className="size-3.5" />
                تعديل
              </BtnV2>
            }
            user={user}
          />

          <BtnV2
            type="button"
            size="sm"
            variant={user.status === "suspended" ? "success" : "destructive"}
            aria-label={
              user.status === "suspended"
                ? `تفعيل حساب ${user.name}`
                : `إيقاف حساب ${user.name}`
            }
          >
            <Power className="size-3.5" />
            {user.status === "suspended" ? "تفعيل" : "إيقاف"}
          </BtnV2>
        </div>
      </TableCell>
    </TableRow>
  );
};
