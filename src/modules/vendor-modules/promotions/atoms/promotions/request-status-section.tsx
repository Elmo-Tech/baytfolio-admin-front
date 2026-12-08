import { RequestStatusBadge } from "./promotion-badges";

import { Hourglass } from "lucide-react";

import type { PromotionRequest } from "../../types/promotions.types";

interface RequestStatusSectionProps {
  request: PromotionRequest;
}

export const RequestStatusSection = ({
  request,
}: RequestStatusSectionProps) => {
  return (
    <section className="space-y-2">
      <h3 className="text-sm font-bold text-text-primary">حالة الطلب</h3>
      <div className="space-y-3 rounded-xl border border-border bg-white p-4 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <RequestStatusBadge status={request.status} />
          <p className="text-text-secondary">
            {request.status === "active" || request.status === "expired"
              ? "تاريخ تقديم الطلب:"
              : "تاريخ التقديم:"}{" "}
            <span className="font-medium text-text-primary">
              {request.submittedDate}
            </span>
          </p>
        </div>

        {request.startDate && request.endDate && (
          <div className="grid grid-cols-1 gap-3 border-t border-border-divider pt-3 sm:grid-cols-2">
            <p className="text-text-secondary">
              تاريخ بدء الترويج:
              <span className="block font-medium text-text-primary">
                {request.startDate}
              </span>
            </p>
            <p className="text-text-secondary">
              تاريخ انتهاء الترويج:
              <span className="block font-medium text-text-primary">
                {request.endDate}
              </span>
            </p>
          </div>
        )}

        {request.note && (
          <div className="rounded-lg bg-background p-3">
            <p className="flex items-center gap-1.5 font-bold text-text-primary">
              <Hourglass className="size-4" />
              {request.status === "rejected" ? "سبب الرفض:" : "ملاحظة الطلب:"}
            </p>
            <p className="mt-1 leading-6 text-text-secondary">{request.note}</p>
          </div>
        )}
      </div>
    </section>
  );
};
