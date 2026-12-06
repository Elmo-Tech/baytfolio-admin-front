import { Outlet } from "react-router";

import { Header, type HeaderProps } from "../dashboard-header/header";
import { Sidebar, type SidebarProps } from "../dashboard-sidebar/sidebar";

interface DashboardLayoutProps {
  sidebar: SidebarProps;
  header: HeaderProps;
}

export const DashboardLayout = ({ sidebar, header }: DashboardLayoutProps) => {
  return (
    <div className="flex xl:fixed xl:inset-0 xl:overflow-hidden">
      <Sidebar {...sidebar} />

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <Header {...header} />

        <main className="min-h-0 flex-1 overflow-y-auto p-6 scrollbar-none">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
