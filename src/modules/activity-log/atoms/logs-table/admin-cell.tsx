import type { AuditAdmin } from "../../types/activity-log.types";

interface AdminCellProps {
  admin: AuditAdmin;
}

export const AdminCell = ({ admin }: AdminCellProps) => {
  return (
    <div className="flex min-w-44 items-center gap-3">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
        {admin.initials}
      </div>

      <div className="flex flex-col items-start gap-1">
        <p className="text-sm font-semibold text-primary">{admin.name}</p>

        <span className="rounded-sm bg-background px-1.5 py-0.5 text-[10px] font-medium text-text-secondary">
          {admin.role}
        </span>
      </div>
    </div>
  );
};
