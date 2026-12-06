import { SidebarLink } from "./sidebar-link";
import { Button } from "../../ui";

import { ChevronRight } from "lucide-react";

import { useSidebarStore } from "@/shared/store/sidebar-store";

import type { SidebarLinks } from "../../../types/sidebar-links.types";
import type {
  SidebarBrandData,
  SidebarFooterData,
} from "../../../types/dashboard-sidebar.types";

export interface SidebarProps {
  brand: SidebarBrandData;
  groups: SidebarLinks[];
  footer?: SidebarFooterData;
}

export const Sidebar = ({ brand, groups, footer }: SidebarProps) => {
  const isOpen = useSidebarStore((state) => state.isOpen);
  const close = useSidebarStore((state) => state.close);

  return (
    <aside
      className={`fixed z-90 xl:sticky top-0 ${isOpen ? "translate-x-0" : "translate-x-74 xl:translate-x-0"} shrink-0 flex h-screen w-70 flex-col overflow-hidden border-l border-border-subtle bg-card transition-all transition-300`}
    >
      <div className="h-22 flex items-center justify-between border-b border-border-divider px-5">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-brand-navy text-2xl font-bold text-brand-gold">
            B
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold leading-6 text-text-primary">
                {brand.title}
              </h2>

              <span className="rounded-sm border border-border-warm bg-background px-2 py-1 text-[10px] font-bold tracking-wider text-brand-gold-strong">
                {brand.badge}
              </span>
            </div>

            <p className="mt-1 text-xs text-text-muted">{brand.subtitle}</p>
          </div>
        </div>

        {/* Close Icon */}
        <Button
          type="button"
          size={"icon"}
          aria-label="إغلاق القائمة الجانبية"
          className="xl:hidden rounded-tl-none rounded-bl-none p-2 absolute top-6 left-0"
          onClick={close}
        >
          <ChevronRight className="size-4" />
        </Button>
      </div>

      <nav className="min-h-0 flex-1 space-y-6 overflow-y-auto px-3 py-5 scrollbar-none">
        {groups.map((group) => (
          <section key={group.title} className="space-y-3">
            <h3 className="px-3 text-xs font-medium leading-5 text-text-muted">
              {group.title}
            </h3>

            <div className="space-y-1">
              {group.items.map((item) => (
                <SidebarLink key={item.to} item={item} />
              ))}
            </div>
          </section>
        ))}
      </nav>

      {footer && (
        <div className="p-3">
          <div className="flex items-center justify-between rounded-lg border border-border-divider bg-background px-3 py-2.5">
            <span className="flex items-center gap-2 text-xs font-medium text-text-secondary">
              <span className="size-2 rounded-full bg-success" />
              {footer.label}
            </span>

            <span className="text-xs font-semibold text-success">
              {footer.status}
            </span>
          </div>
        </div>
      )}
    </aside>
  );
};
