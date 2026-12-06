import { Badge } from "@/shared/components/ui";

import { ComplianceRing } from "../../atoms/compliance-ring";

import { Image as ImageIcon, Settings2, Stamp } from "lucide-react";

import { contentCopy } from "../../constants/general-settings.constants";
import { contentStandardsDisplay } from "../../data/content-settings.data";

export const ContentSideColumn = () => {
  const quality = contentCopy.qualityCard;
  const size = contentCopy.sizeCard;
  const display = contentStandardsDisplay;
  const standard = display.standardSize;

  return (
    <aside className="space-y-4">
      <section className="rounded-xl border border-border bg-white p-5 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <span className="rounded bg-badge-info-bg px-2 py-1 text-[11px] font-semibold text-badge-info-fg">
            {quality.badge}
          </span>

          <Settings2 className="size-5 text-text-secondary" />
        </div>

        <h2 className="mt-3 text-lg font-bold text-primary">{quality.title}</h2>

        <p className="mt-2 text-[13px] leading-6 text-text-secondary">
          {quality.description}
        </p>

        <div className="mt-4 flex items-center gap-4 rounded-lg bg-light-sand/30 p-4">
          <ComplianceRing value={display.compliancePercent} />

          <div>
            <p className="text-sm font-bold text-primary">
              {display.complianceTitle}
            </p>

            <p className="mt-1 text-xs leading-5 text-text-secondary">
              {display.complianceSubtitle}
            </p>
          </div>
        </div>

        <p className="mt-4 flex items-center gap-2 text-xs font-medium text-text-secondary">
          <Stamp className="size-4 shrink-0 text-status-pending-fg" />
          {quality.approvalNote}
        </p>
      </section>

      <section className="rounded-xl border border-border bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-base font-bold text-primary">{size.title}</h2>

          <ImageIcon className="size-5 text-text-secondary" />
        </div>

        <div className="relative mt-4 rounded-lg bg-light-sand/30 px-4 pb-4 pt-8 text-center">
          <Badge className="absolute left-3 top-3 bg-emerald-100 text-emerald-700">
            {size.badge}
          </Badge>

          <ImageIcon className="mx-auto size-8 text-text-secondary" />

          <p className="mt-2 text-lg font-bold text-primary" dir={"ltr"}>
            {standard.dimensions}
          </p>

          <p className="mt-0.5 text-xs text-text-secondary">
            {standard.ratioLabel}
          </p>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-light-sand/30 p-3 text-center">
            <p className="text-[11px] text-text-secondary">
              {standard.minSizeLabel}
            </p>

            <p className="mt-1 text-sm font-bold text-primary" dir={"ltr"}>
              {standard.minSize}
            </p>
          </div>

          <div className="rounded-lg bg-light-sand/30 p-3 text-center">
            <p className="text-[11px] text-text-secondary">
              {standard.colorSpaceLabel}
            </p>

            <p className="mt-1 text-sm font-bold text-primary" dir={"ltr"}>
              {standard.colorSpace}
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs">
          <span className="text-text-secondary">
            {standard.maxFileSizeLabel}
          </span>

          <span className="font-bold text-primary">{standard.maxFileSize}</span>
        </div>
      </section>
    </aside>
  );
};
