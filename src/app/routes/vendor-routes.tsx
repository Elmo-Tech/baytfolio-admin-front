import { redirect } from "react-router";

import { VendorLayout } from "@/app/vendor-layout";
import { DashboardPage } from "@/modules/vendor-modules/dashboard";
import { ShowroomProfilePage } from "@/modules/vendor-modules/showroom-profile";
import { CreateRoomPage, RoomsPage } from "@/modules/vendor-modules/rooms";
import {
  CreatePackagePage,
  PackagesPage,
} from "@/modules/vendor-modules/packages";
import { ReviewsPage } from "@/modules/vendor-modules/reviews";
import { PromotionsPage } from "@/modules/vendor-modules/promotions";
import { AnalyticsPage } from "@/modules/vendor-modules/analytics";
import { TeamAndPermissionsPage } from "@/modules/vendor-modules/team-and-permissions";
import { ContractAndUsagePage } from "@/modules/vendor-modules/contract-and-usage";

export const vendorRoutes = [
  {
    path: "vendor",
    children: [
      // Vendor Pages
      { index: true, loader: () => redirect("/vendor/dashboard") },
      {
        Component: VendorLayout,

        children: [
          { path: "dashboard", Component: DashboardPage },
          { path: "showroom-profile", Component: ShowroomProfilePage },
          { path: "rooms", Component: RoomsPage },
          { path: "rooms/create", Component: CreateRoomPage },
          { path: "packages", Component: PackagesPage },
          { path: "packages/create", Component: CreatePackagePage },
          { path: "reviews", Component: ReviewsPage },
          { path: "promotions", Component: PromotionsPage },
          { path: "analytics", Component: AnalyticsPage },
          { path: "team-and-permissions", Component: TeamAndPermissionsPage },
          { path: "contract-and-usage", Component: ContractAndUsagePage },
        ],
      },
    ],
  },
];
