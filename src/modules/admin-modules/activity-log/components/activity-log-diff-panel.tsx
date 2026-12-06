import { DiffStateBox } from "../atoms/diff/diff-state-box";
import { DiffPanelEventMeta } from "../atoms/diff/diff-panel-event-meta";
import { DiffPanelExecutorMeta } from "../atoms/diff/diff-panel-executor-meta";
import { DiffPanelSignatureMeta } from "../atoms/diff/diff-panel-signature-meta";
import { DiffPanelTargetMeta } from "../atoms/diff/diff-panel-target-meta";

import { FileSearch, NotebookText } from "lucide-react";

import { activityLogCopy } from "../constants/activity-log.constants";

import type { AuditLogEntry } from "../types/activity-log.types";

interface ActivityLogDiffPanelProps {
  log: AuditLogEntry;
}

export const ActivityLogDiffPanel = ({ log }: ActivityLogDiffPanelProps) => {
  return (
    <aside className="h-fit rounded-xl border border-border bg-white p-4 shadow-sm xl:sticky xl:top-4">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h2 className="flex items-center gap-2 text-base font-bold text-primary">
          <span className="flex size-9 items-center justify-center rounded-md border border-border bg-background">
            <FileSearch className="size-4.5 text-text-secondary" />
          </span>
          {activityLogCopy.diffPanelTitle}
        </h2>

        <span
          dir="ltr"
          className="rounded-sm bg-background px-1.5 py-0.5 text-[11px] font-medium text-text-secondary"
        >
          ID: #{log.id}
        </span>
      </div>

      {/* Meta */}
      <dl className="mt-4 space-y-2.5 rounded-lg bg-background/70 p-3 text-xs leading-5">
        <DiffPanelExecutorMeta log={log} />

        <DiffPanelEventMeta log={log} />

        <DiffPanelTargetMeta log={log} />

        <DiffPanelSignatureMeta log={log} />
      </dl>

      {/* States comparison */}
      <p className="mt-4 text-xs font-semibold text-text-secondary">
        {activityLogCopy.statesComparison}
      </p>

      <div className="mt-2 space-y-3">
        <DiffStateBox
          title={activityLogCopy.previousState}
          revision={log.previousRevision}
          variant="previous"
          state={log.panelPreviousState}
          compareTo={log.panelNewState}
        />

        <DiffStateBox
          title={activityLogCopy.newState}
          revision={log.newRevision}
          variant="new"
          state={log.panelNewState}
          compareTo={log.panelPreviousState}
        />
      </div>

      {/* Justification */}
      <div className="mt-4 rounded-lg bg-background/70 p-3">
        <p className="flex items-center gap-1.5 text-xs font-bold text-primary">
          <NotebookText className="size-4 text-accent" />
          {activityLogCopy.justificationTitle}
        </p>

        <p className="mt-2 text-xs leading-6 text-text-secondary">
          «{log.justification}»
        </p>
      </div>
    </aside>
  );
};
