import { Badge } from "@/shared/components/ui";

import type { ReactNode } from "react";

import type { LucideIcon } from "lucide-react";

interface SectionCardProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  badge?: string;
  children: ReactNode;
  details?: ReactNode;
}

export const SectionCard = ({
  icon: Icon,
  title,
  description,
  badge,
  children,
  details,
}: SectionCardProps) => {
  return (
    <section className="overflow-hidden rounded-xl border border-border-subtle bg-card shadow-none">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-divider bg-background px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="rounded-md border border-border-divider bg-card p-2 text-text-primary">
            <Icon className="size-5" />
          </span>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-text-primary">{title}</h2>

              {badge && (
                <Badge className="bg-primary/10 text-primary">{badge}</Badge>
              )}
            </div>

            {description && (
              <p className="mt-0.5 text-xs leading-5 text-text-secondary">
                {description}
              </p>
            )}
          </div>
        </div>

        {details && details}
      </div>
      <div className="space-y-6 p-5">{children}</div>
    </section>
  );
};
