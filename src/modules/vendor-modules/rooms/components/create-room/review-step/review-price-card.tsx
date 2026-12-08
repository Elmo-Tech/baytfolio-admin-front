import { Badge } from "@/shared/components/ui";

import { Banknote, Truck } from "lucide-react";

import { ReviewCardHeader } from "./review-card-header";

interface ReviewPriceCardProps {
  onEdit: () => void;
}

export const ReviewPriceCard = ({ onEdit }: ReviewPriceCardProps) => {
  return (
    <section className="overflow-hidden rounded-xl border border-border-subtle bg-card">
      <ReviewCardHeader icon={Banknote} title="السعر والتوفر" onEdit={onEdit} />

      <div className="space-y-4 p-5">
        <div className="flex flex-wrap items-end justify-between gap-4 rounded-xl bg-background p-4">
          <div>
            <p className="text-[11px] text-text-secondary">
              السعر الحالي للعميل
            </p>
            <p className="mt-1 text-3xl font-bold text-text-primary">
              95,000 <span className="text-sm font-medium">ج.م</span>
            </p>
          </div>
          <div className="text-start">
            <p className="flex items-center gap-2">
              <span className="text-sm text-text-secondary line-through">
                110,000 ج.م
              </span>
              <Badge className="bg-brand-navy text-primary-foreground">
                خصم 14%
              </Badge>
            </p>
            <p className="mt-1 text-[11px] text-text-secondary">
              وفر 15,000 ج.م كعرض حصري
            </p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-background p-4">
            <p className="text-[11px] text-text-secondary">حالة توفر المخزون</p>
            <p className="mt-1 flex items-center gap-2 font-bold text-text-primary">
              <span className="size-2 rounded-full bg-primary" />
              متاحة وجاهزة للطلب
            </p>
          </div>
          <div className="rounded-xl bg-background p-4">
            <p className="text-[11px] text-text-secondary">
              مدة التجهيز والتسليم
            </p>
            <p className="mt-1 flex items-center gap-2 font-bold text-text-primary">
              <Truck className="size-4 text-text-secondary" />
              14 يوم عمل
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-text-secondary">
          <span>شامل ضريبة القيمة المضافة والشحن والتركيب</span>
          <span>تسعير نهائي</span>
        </div>
      </div>
    </section>
  );
};
