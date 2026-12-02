import type { ReactNode } from "react";

import { Badge } from "@/shared/components/ui";

import type { LucideIcon } from "lucide-react";

interface SettingsSectionCardProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  badge?: string;
  badgeClassName?: string;
  children: ReactNode;
  bodyClassName?: string;
}

export const SettingsSectionCard = ({
  icon: Icon,
  title,
  description,
  badge,
  badgeClassName = "",
  children,
  bodyClassName = "p-5",
}: SettingsSectionCardProps) => {
  return (
    <section className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border bg-light-sand/30 px-5 py-4">
        <div className="flex items-start gap-3">
          <span className="rounded-md border border-border bg-white p-2 text-primary">
            <Icon className="size-5" />
          </span>

          <div>
            <h2 className="text-base font-bold text-primary">{title}</h2>

            {description && (
              <p className="mt-0.5 text-xs leading-5 text-text-secondary">
                {description}
              </p>
            )}
          </div>
        </div>

        {badge && <Badge className={`${badgeClassName}`}>{badge}</Badge>}
      </header>

      <div className={bodyClassName}>{children}</div>
    </section>
  );
};
