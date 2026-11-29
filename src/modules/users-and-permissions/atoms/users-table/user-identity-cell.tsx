import type { TeamUser } from "../../types/users-and-permissions.types";

interface UserIdentityCellProps {
  user: TeamUser;
}

export const UserIdentityCell = ({ user }: UserIdentityCellProps) => {
  return (
    <div className="flex items-center gap-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-primary/5 text-sm font-bold text-primary">
        {user.avatarInitial}
      </span>

      <div className="min-w-0">
        <p className="text-sm font-semibold text-primary">{user.name}</p>

        <p className="font-inter mt-1 text-[11px] text-text-muted">{user.id}</p>
      </div>
    </div>
  );
};
