import { BtnV2 } from "@/shared/components/common";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui";
import { ItemTypeChip } from "../../atoms/promotions/promotion-badges";
import { RequestStatusSection } from "../../atoms/promotions/request-status-section";

import { Calendar } from "lucide-react";

import { promotionTypePresentation } from "../../constants/promotions.constants";

import type { PromotionRequest } from "../../types/promotions.types";

interface PromotionDetailsDialogProps {
  request: PromotionRequest | null;
  onClose: () => void;
}

export const PromotionDetailsDialog = ({
  request,
  onClose,
}: PromotionDetailsDialogProps) => {
  const PromotionTypeIcon = request
    ? promotionTypePresentation[request.promotionType].icon
    : null;

  return (
    <Dialog
      open={request !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>تفاصيل طلب الترويج</DialogTitle>
          <DialogDescription>
            راجع بيانات طلب الترويج وحالته الحالية.
          </DialogDescription>
        </DialogHeader>

        {request && PromotionTypeIcon && (
          <div className="space-y-5">
            <section className="space-y-2">
              <h3 className="text-sm font-bold text-text-primary">
                العنصر المراد ترويجه
              </h3>
              <div className="flex items-center gap-3 rounded-xl border border-border bg-white p-4">
                <img
                  src={request.itemImage}
                  alt={request.itemName}
                  className="size-14 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold text-text-primary">
                    {request.itemName}
                  </p>
                  <p className="text-xs text-text-secondary">
                    {request.itemCode}
                  </p>
                </div>
                <ItemTypeChip itemType={request.itemType} />
              </div>
            </section>

            <section className="space-y-2">
              <h3 className="text-sm font-bold text-text-primary">
                بيانات الترويج
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-white p-4">
                  <p className="text-xs text-text-secondary">نوع الترويج</p>
                  <p className="mt-1 flex items-center gap-2 font-bold text-text-primary">
                    <PromotionTypeIcon className="size-4" />
                    {promotionTypePresentation[request.promotionType].label}
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-white p-4">
                  <p className="text-xs text-text-secondary">عدد الأيام</p>
                  <p className="mt-1 flex items-center gap-2 font-bold text-text-primary">
                    <Calendar className="size-4" />
                    {request.days} أيام
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-2">
              <h3 className="text-sm font-bold text-text-primary">
                ملخص التكلفة
              </h3>
              <div className="space-y-3 rounded-xl border border-border bg-white p-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">سعر اليوم</span>
                  <span className="font-medium text-text-primary">
                    {request.pricePerDay} ج.م / يوم
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">
                    عدد الأيام المطلوبة
                  </span>
                  <span className="font-medium text-text-primary">
                    {request.days}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-border-divider pt-3">
                  <span className="font-bold text-text-primary">
                    الإجمالي المطلوب
                  </span>
                  <span className="text-lg font-bold text-text-primary">
                    {request.total} ج.م
                  </span>
                </div>
              </div>
            </section>

            <RequestStatusSection request={request} />

            <DialogFooter>
              <BtnV2 type="button" variant="white" onClick={onClose}>
                إغلاق
              </BtnV2>
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
