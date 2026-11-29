import { Badge } from "@/shared/components/ui";

import { BadgeCheck } from "lucide-react";

import {
  businessAccountClassNames,
  businessAccountsCopy,
} from "../constants/business-accounts.constants";

import type { BusinessAccount } from "../types/business-accounts.types";

interface BusinessAccountHeaderProps {
  account: BusinessAccount;
}

export const BusinessAccountHeader = ({
  account,
}: BusinessAccountHeaderProps) => {
  return (
    <section className="rounded-2xl bg-card px-5 py-5 shadow-sm sm:px-7">
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-primary text-xl font-bold text-primary-foreground">
          {account.avatarLetter}
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center max-sm:justify-center gap-x-3 gap-y-2">
            <h1 className="text-xl font-bold text-primary sm:text-2xl">
              {account.name}
            </h1>

            <span className="rounded-md bg-surface-admin px-2 py-1 text-[11px] font-semibold tracking-wide text-users-text-secondary">
              {account.reference}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center max-sm:justify-center gap-2">
            <Badge className={businessAccountClassNames.activeBadge}>
              <span className="size-1.5 rounded-full bg-success" />
              {businessAccountsCopy.activeStatus}
            </Badge>

            {account.verified && (
              <Badge className={businessAccountClassNames.verifiedBadge}>
                <BadgeCheck className="size-3.5" />
                {businessAccountsCopy.verifiedStatus}
              </Badge>
            )}

            <Badge className={businessAccountClassNames.planBadge}>
              <BadgeCheck className="size-4" />

              {account.plan.name}

              <span className="ms-1.5">• {account.plan.nameEn}</span>
            </Badge>
          </div>
        </div>
      </div>
    </section>
  );
};
