import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "../../ui";
import { BtnV2 } from "../../common";

import type { HeaderUserData } from "../../../types/dashboard-header.types";

interface ProfileMenuProps {
  user: HeaderUserData;
}

export const ProfileMenu = ({ user }: ProfileMenuProps) => {
  const isImage = false;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="flex items-center gap-3 cursor-pointer">
          <div className="user-image bg-primary overflow-hidden size-10 rounded-full flex items-center justify-center">
            {isImage ? (
              <img
                src="/"
                alt=""
                width={32}
                height={32}
                loading="lazy"
                className=""
              />
            ) : (
              <span className="text-[14px] font-semibold text-primary-foreground">
                {user.initials}
              </span>
            )}
          </div>

          <div className="hidden flex-col items-start gap-1 sm:flex">
            <p className="whitespace-nowrap text-xs font-semibold leading-5 text-text-primary sm:text-sm">
              {user.name}
            </p>
            <p className="whitespace-nowrap text-[10px] leading-5 text-text-muted sm:text-xs">
              {user.role}
            </p>
          </div>
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent>
        <BtnV2 type="button" variant={"destructive"} className="w-full">
          Log out
        </BtnV2>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
