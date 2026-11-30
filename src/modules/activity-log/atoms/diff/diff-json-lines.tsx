import type { DiffLine } from "../../utils/activity-log-diff";

interface DiffJsonLinesProps {
  lines: DiffLine[];
  variant: "previous" | "new";
  showSigns?: boolean;
}

export const DiffJsonLines = ({
  lines,
  variant,
  showSigns = false,
}: DiffJsonLinesProps) => {
  const changedClassName =
    variant === "previous" ? "bg-status-suspended-bg" : "bg-status-active-bg";
  const sign = variant === "previous" ? "-" : "+";

  return (
    <div dir="ltr" className="overflow-x-auto p-3 text-left">
      <pre className="text-xs leading-6 text-text-secondary">
        {lines.map((line, index) => (
          <div
            key={`${line.key ?? "brace"}-${index}`}
            className={`whitespace-pre rounded-sm px-1.5 ${
              line.changed ? changedClassName : ""
            }`}
          >
            {showSigns && line.changed ? `${sign} ` : ""}

            {line.text.trimStart()}
          </div>
        ))}
      </pre>
    </div>
  );
};
