import type { ReactNode } from "react";

import { Badge } from "@/shared/components/ui";

import type { LucideIcon } from "lucide-react";

interface SectionCardProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  badge?: string;
  badgeClassName?: string;
  children: ReactNode;
}

export const SectionCard = ({
  icon: Icon,
  title,
  description,
  badge,
  badgeClassName = "",
  children,
}: SectionCardProps) => {
  return (
    <section className="overflow-hidden rounded-xl border border-border-subtle bg-card shadow-none">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border-divider bg-background px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="rounded-md border border-border-divider bg-card p-2 text-text-primary">
            <Icon className="size-5" />
          </span>

          <div>
            <h2 className="text-base font-bold text-text-primary">{title}</h2>

            {description && (
              <p className="mt-0.5 text-xs leading-5 text-text-secondary">
                {description}
              </p>
            )}
          </div>
        </div>

        {badge && <Badge className={badgeClassName}>{badge}</Badge>}
      </header>

      <div className="space-y-6 p-5">{children}</div>
    </section>
  );
};
