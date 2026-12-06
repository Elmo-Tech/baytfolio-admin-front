import { MenuIcon } from "./menu-icon";
import { NotificationsMenu } from "./notifications-menu";
import { ProfileMenu } from "./profile-menu";

import { Building2 } from "lucide-react";

import type {
  HeaderUserData,
  HeaderShowroomData,
} from "../../../types/dashboard-header.types";

export interface HeaderProps {
  user: HeaderUserData;
  showroom?: HeaderShowroomData;
  showNotifications?: boolean;
}

export const Header = ({
  user,
  showroom,
  showNotifications = false,
}: HeaderProps) => {
  return (
    <header className="sticky top-0 z-40 flex h-22 items-center justify-between gap-3 border-b border-border-subtle bg-card px-6">
      <div className="flex items-center gap-3">
        <div className="block xl:hidden">
          <MenuIcon />
        </div>

        {showroom && (
          <div className="hidden sm:flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-lg bg-brand-navy text-primary-foreground">
              <Building2 className="size-5" />
            </span>

            <span className="flex items-center gap-2">
              <span className="text-sm font-bold text-text-primary">
                {showroom.name}
              </span>

              <span className="rounded-full bg-success/10 px-2 py-0.5 text-[11px] font-semibold text-success">
                {showroom.statusLabel}
              </span>
            </span>
          </div>
        )}
      </div>

      <div className="flex-1 flex items-center justify-end gap-4">
        {showNotifications && <NotificationsMenu />}

        <div
          className={`relative ${showNotifications && "border-r border-border-divider pr-2 sm:pr-4 lg:pr-5"}`}
        >
          <ProfileMenu user={user} />
        </div>
      </div>
    </header>
  );
};
