import { redirect } from "react-router";

import { AdminLayout } from "@/app/admin-layout";
import { DashboardPage } from "@/modules/admin-modules/dashboard";
import {
  ShowroomJoinRequestDetailsPage,
  ShowroomJoinRequestsPage,
  ShowroomOnboardingWizardPage,
} from "@/modules/admin-modules/showroom-join-requests";
import {
  ShowroomDetailsPage,
  ShowroomsPage,
} from "@/modules/admin-modules/showrooms";
import { UserDetailsPage, UsersPage } from "@/modules/admin-modules/users";
import { CategoriesAndTagsPage } from "@/modules/admin-modules/categories-and-tags";
import { ReviewsPage } from "@/modules/admin-modules/reviews";
import { PromotionsPage } from "@/modules/admin-modules/promotions";
import { BusinessAccountsPage } from "@/modules/admin-modules/business-accounts";
import { AnalyticsPage } from "@/modules/admin-modules/analytics";
import {
  CMSPage,
  ContactInformationPage,
  HelpCenterPage,
  PrivacyPolicyPage,
  TermsAndConditionsPage,
} from "@/modules/admin-modules/cms";
import { UsersAndPermissionsPage } from "@/modules/admin-modules/users-and-permissions";
import { ActivityLogPage } from "@/modules/admin-modules/activity-log";
import { GeneralSettingsPage } from "@/modules/admin-modules/general-settings";

export const adminRoutes = [
  {
    path: "admin",
    children: [
      // Dahsboard Pages
      { index: true, loader: () => redirect("/admin/dashboard") },
      {
        Component: AdminLayout,

        children: [
          { path: "dashboard", Component: DashboardPage },
          {
            path: "showroom-join-requests",
            children: [
              { index: true, Component: ShowroomJoinRequestsPage },
              {
                path: ":requestId",
                children: [
                  { index: true, Component: ShowroomJoinRequestDetailsPage },
                  {
                    path: "setup",
                    Component: ShowroomOnboardingWizardPage,
                  },
                ],
              },
            ],
          },
          {
            path: "showrooms",
            children: [
              { index: true, Component: ShowroomsPage },
              { path: ":showroomId", Component: ShowroomDetailsPage },
            ],
          },
          {
            path: "users",
            children: [
              { index: true, Component: UsersPage },
              { path: ":userId", Component: UserDetailsPage },
            ],
          },
          {
            path: "categories-and-tags",
            Component: CategoriesAndTagsPage,
          },
          {
            path: "reviews",
            Component: ReviewsPage,
          },
          {
            path: "promotions",
            Component: PromotionsPage,
          },
          {
            path: "business-accounts",
            Component: BusinessAccountsPage,
          },
          { path: "analytics", Component: AnalyticsPage },
          {
            path: "cms",
            children: [
              { index: true, Component: CMSPage },
              { path: "help-center", Component: HelpCenterPage },
              {
                path: "contact-information",
                Component: ContactInformationPage,
              },
              { path: "privacy-policy", Component: PrivacyPolicyPage },
              {
                path: "terms-and-conditions",
                Component: TermsAndConditionsPage,
              },
            ],
          },
          { path: "users-and-permissions", Component: UsersAndPermissionsPage },
          { path: "activity-log", Component: ActivityLogPage },
          { path: "general-settings", Component: GeneralSettingsPage },
        ],
      },
    ],
  },
];
