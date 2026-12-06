import type { AuditState, AuditStateValue } from "../types/activity-log.types";

export interface DiffLine {
  key: string | null;
  text: string;
  changed: boolean;
}

export function formatStateValue(value: AuditStateValue): string {
  if (typeof value === "string") return `"${value}"`;
  if (Array.isArray(value)) {
    return `[${value.map((item) => `"${item}"`).join(", ")}]`;
  }
  return String(value);
}

function isChanged(
  key: string,
  state: AuditState,
  compareTo: AuditState,
): boolean {
  if (!(key in state) || !(key in compareTo)) return true;
  return formatStateValue(state[key]) !== formatStateValue(compareTo[key]);
}

/**
 * Builds the rendered JSON lines for one side of a diff. Each side renders
 * its own keys in insertion order; a line is flagged as changed when the
 * compared side holds a different value (or does not hold the key at all).
 */
export function buildDiffLines(
  state: AuditState,
  compareTo: AuditState,
): DiffLine[] {
  const keys = Object.keys(state);

  const lines: DiffLine[] = [{ key: null, text: "{", changed: false }];

  keys.forEach((key, index) => {
    const comma = index < keys.length - 1 ? "," : "";

    lines.push({
      key,
      text: `  "${key}": ${formatStateValue(state[key])}${comma}`,
      changed: isChanged(key, state, compareTo),
    });
  });

  lines.push({ key: null, text: "}", changed: false });

  return lines;
}
