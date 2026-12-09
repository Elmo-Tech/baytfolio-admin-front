import { BtnV2 } from "@/shared/components/common";

import type { TeamRole } from "../../types/team-and-permissions.types";

interface RoleCardProps {
  role: TeamRole;
  selected: boolean;
  onSelect: (roleId: TeamRole["id"]) => void;
}

export const RoleCard = ({ role, selected, onSelect }: RoleCardProps) => {
  return (
    <BtnV2
      type="button"
      variant="none"
      aria-pressed={selected}
      onClick={() => onSelect(role.id)}
      className={`h-auto! w-full! flex-col items-start gap-1 rounded-xl border p-3! text-start whitespace-normal transition-colors ${
        selected
          ? "border-badge-warning-fg/50 bg-background"
          : "border-border bg-white hover:bg-background/60"
      }`}
    >
      <span className="text-sm font-bold text-text-primary">{role.name}</span>
      <span className="text-xs font-medium text-text-secondary">
        {role.membersCount} {role.membersCount === 1 ? "عضو" : "أعضاء"}
      </span>
    </BtnV2>
  );
};
