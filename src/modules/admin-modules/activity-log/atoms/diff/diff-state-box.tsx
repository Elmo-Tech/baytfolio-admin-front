import { MinusCircle, PlusCircle } from "lucide-react";

import { buildDiffLines } from "../../utils/activity-log-diff";

import { DiffJsonLines } from "./diff-json-lines";

import type { AuditState } from "../../types/activity-log.types";

interface DiffStateBoxProps {
  title: string;
  revision: string;
  variant: "previous" | "new";
  state: AuditState;
  compareTo: AuditState;
  showSigns?: boolean;
}

export const DiffStateBox = ({
  title,
  revision,
  variant,
  state,
  compareTo,
  showSigns = false,
}: DiffStateBoxProps) => {
  const isPrevious = variant === "previous";

  return (
    <div
      className={`overflow-hidden rounded-lg border ${
        isPrevious
          ? "border-status-suspended-fg/25 bg-status-suspended-bg/40"
          : "border-status-active-fg/25 bg-status-active-bg/40"
      }`}
    >
      <div className="flex items-center justify-between gap-2 px-3 pt-3">
        <p
          className={`flex items-center gap-1.5 text-sm font-semibold ${
            isPrevious ? "text-status-suspended-fg" : "text-status-active-fg"
          }`}
        >
          {isPrevious ? (
            <MinusCircle className="size-4" />
          ) : (
            <PlusCircle className="size-4" />
          )}
          {title}
        </p>

        <span
          dir="ltr"
          className="rounded-sm bg-white/80 px-1.5 py-0.5 font-mono text-[11px] text-text-secondary"
        >
          rev: {revision}
        </span>
      </div>

      <DiffJsonLines
        lines={buildDiffLines(state, compareTo)}
        variant={variant}
        showSigns={showSigns}
      />
    </div>
  );
};
