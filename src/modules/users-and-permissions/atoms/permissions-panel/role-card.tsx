import { Badge } from "@/shared/components/ui";

import { LockKeyhole, ShieldCheck, UsersRound } from "lucide-react";

import type { RoleSummary } from "../../types/users-and-permissions.types";

interface RoleCardProps {
  role: RoleSummary;
  selected: boolean;
  activePermissionCount: number;
  onSelect: () => void;
}

export const RoleCard = ({
  role,
  selected,
  activePermissionCount,
  onSelect,
}: RoleCardProps) => {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={`w-full rounded-xl border p-3 text-start transition-colors focus-visible:ring-2 focus-visible:ring-ring ${
        selected
          ? "border-accent bg-white shadow-sm ring-1 ring-accent/20"
          : "border-border bg-card hover:border-accent/50"
      }`}
    >
      <div className="flex items-start gap-3">
        <span
          className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${role.iconClass}`}
        >
          <ShieldCheck className="size-5" />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <p className="font-inter text-sm font-bold text-primary">
              {role.label}
            </p>

            {role.role === "super_admin" ? (
              <Badge
                variant="outline"
                className="gap-1 border-border bg-muted text-[10px] text-text-secondary"
              >
                <LockKeyhole className="size-3" />
                محمي
              </Badge>
            ) : selected ? (
              <Badge className="bg-accent/10 text-[10px] text-accent">
                محدد
              </Badge>
            ) : null}
          </div>

          <p className="mt-1 text-[11px] leading-5 text-text-secondary">
            {role.description}
          </p>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <Badge className={role.badgeClass}>
              <UsersRound className="me-1 size-3" />
              {role.members} مستخدم
            </Badge>

            <span className="text-[10px] font-medium text-text-secondary">
              {activePermissionCount} صلاحية نشطة
            </span>
          </div>
        </div>
      </div>
    </button>
  );
};
