import { useDashboardFilters } from "../../../hooks/use-dashboard-filters";
import { scalePlatformAnalytics } from "../../../utils/apply-dashboard-filters";
import { platformAnalyticsMock } from "../api/platform-analytics.mock";

export function usePlatformAnalytics() {
  const { scaleFactor } = useDashboardFilters();
  const { contentGrowth, showroomStatus, contractStatus } =
    scalePlatformAnalytics(platformAnalyticsMock, scaleFactor);

  return { contentGrowth, showroomStatus, contractStatus };
}
