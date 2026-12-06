import {
  Archive,
  ClipboardClock,
  DoorOpen,
  Megaphone,
  type LucideIcon,
} from "lucide-react";

import type { DashboardStatKey } from "../data/dashboard-stats.data";

interface DashboardStatPresentation {
  icon: LucideIcon;
  iconClassName: string;
}

export const dashboardStatsPresentation: Record<
  DashboardStatKey,
  DashboardStatPresentation
> = {
  publishedRooms: {
    icon: DoorOpen,
    iconClassName: "bg-badge-info-bg text-badge-info-fg",
  },
  publishedPackages: {
    icon: Archive,
    iconClassName: "bg-success/10 text-success",
  },
  activeCampaigns: {
    icon: Megaphone,
    iconClassName: "bg-users-stat-neutral-bg text-brand-navy",
  },
  pendingCampaigns: {
    icon: ClipboardClock,
    iconClassName: "bg-badge-warning-bg text-badge-warning-fg",
  },
};
