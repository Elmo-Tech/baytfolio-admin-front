import { Badge } from "@/shared/components/ui";
import { RoomPreviewHeader } from "../room-preview-header";
import { CompletionCard } from "../completion-card";
import { AvailabilityField } from "../../../atoms/create-room/availability-field";
import { DiscountTypeField } from "../../../atoms/create-room/discount-type-field";
import { SectionCard } from "../../../atoms/create-room/section-card";
import { TextField } from "../../../atoms/create-room/text-field";

import { Banknote, Tag } from "lucide-react";

import type { UseFormReturn } from "react-hook-form";

import { priceCompletionItems } from "../../../data/create-room.data";

import type { CreateRoomValues } from "../../../types/rooms.types";

interface PriceRoomStepProps {
  form: UseFormReturn<CreateRoomValues>;
}

export const PriceRoomStep = ({ form }: PriceRoomStepProps) => {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <SectionCard
          icon={Banknote}
          title="السعر والتوفر"
          description="حدد سعر الغرفة وحالة توفرها ومدة التجهيز."
        >
          <TextField
            control={form.control}
            name="price"
            label="السعر الحالي"
            required
            numeric
            note="السعر المعروض للعميل شامل الضريبة"
            endAddon={<span className="text-xs text-text-secondary">ج.م</span>}
            helper="هذا هو السعر الأساسي الذي سيدفعه المشتري عبر منصة بيت فوليو شامل الضريبة."
          />

          <DiscountTypeField control={form.control} />

          <TextField
            control={form.control}
            name="discountValue"
            label="قيمة الخصم"
            required
            numeric
            endAddon={<span className="text-xs text-text-secondary">ج.م</span>}
          />

          <p className="flex flex-wrap items-center gap-2 rounded-xl bg-background px-4 py-3 text-sm text-text-secondary">
            <Tag className="size-4 text-brand-gold" />
            السعر قبل الخصم:
            <span className="font-bold text-text-primary">110,000 ج.م</span>•
            التوفير:
            <span className="font-bold text-text-primary">
              15,000 ج.م (14%)
            </span>
          </p>

          <AvailabilityField control={form.control} />

          <TextField
            control={form.control}
            name="preparationDays"
            label="مدة التجهيز"
            required
            numeric
            endAddon={<span className="text-xs text-text-secondary">يوم</span>}
            helper="المدة المتوقعة لتجهيز الغرفة وتسليمها للعميل بالأيام (مثال: 14 يوماً)."
          />
        </SectionCard>
      </div>

      <div className="space-y-4">
        <section className="rounded-xl border border-border-subtle bg-card p-5">
          <RoomPreviewHeader title="معاينة السعر" />

          <div className="mt-4 rounded-xl bg-background p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-text-secondary">
                السعر النهائي:
              </span>
              <span className="text-xl font-bold text-text-primary">
                95,000 <span className="text-xs font-medium">ج.م</span>
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between gap-3">
              <span className="text-xs text-text-secondary line-through">
                110,000 ج.م
              </span>
              <Badge className="bg-success/10 text-success">وفر 14%</Badge>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-medium text-success">
              <span className="size-2 rounded-full bg-success" />
              متاحة للطلب
            </span>
            <span className="text-text-secondary">مدة التجهيز: 14 يوم</span>
          </div>
        </section>

        <CompletionCard
          summary="3 من 3 بيانات أساسية مكتملة"
          items={priceCompletionItems}
        />
      </div>
    </div>
  );
};
