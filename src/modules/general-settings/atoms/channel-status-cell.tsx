import { Check } from "lucide-react";

interface ChannelStatusCellProps {
  enabled: boolean;
}

export const ChannelStatusCell = ({ enabled }: ChannelStatusCellProps) => {
  if (!enabled) {
    return (
      <span className="inline-flex size-6 items-center justify-center rounded bg-muted/70 text-sm text-text-muted">
        –
      </span>
    );
  }

  return (
    <span className="inline-flex size-6 items-center justify-center rounded bg-status-active-bg text-status-active-fg">
      <Check className="size-3.5" />
    </span>
  );
};
