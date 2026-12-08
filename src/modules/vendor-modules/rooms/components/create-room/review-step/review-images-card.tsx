import { Badge } from "@/shared/components/ui";
import { ReviewCardHeader } from "./review-card-header";

import { ImagePlus } from "lucide-react";

import { roomImages } from "../../../data/room-media.data";

const componentChips = [
  "سرير كينج (200×200 سم)",
  "2 كومودينو جانبي",
  "خزانة ملابس 6 ضلف",
  "تسريحة ومرآة مضيئة",
];

interface ReviewImagesCardProps {
  onEdit: () => void;
}

export const ReviewImagesCard = ({ onEdit }: ReviewImagesCardProps) => {
  return (
    <section className="overflow-hidden rounded-xl border border-border-subtle bg-card">
      <ReviewCardHeader
        icon={ImagePlus}
        title="الصور والمكونات"
        onEdit={onEdit}
      />

      <div className="space-y-4 p-5">
        <div className="relative overflow-hidden rounded-xl">
          <img
            src={roomImages[0].image}
            alt="الغلاف الرئيسي للغرفة"
            className="aspect-16/10 w-full object-cover"
          />
          <Badge className="absolute bottom-3 inset-s-3 bg-brand-navy text-primary-foreground">
            الغلاف الرئيسي
          </Badge>
        </div>

        <div>
          <h3 className="font-bold text-text-primary">
            4 صور مرفوعة (عالية الدقة)
          </h3>
          <p className="mt-1 text-xs leading-5 text-text-secondary">
            الصور تغطي الزوايا الشاملة، التفاصيل الحبيبية للملمس، والأبعاد
            التخطيطية المرفقة.
          </p>
        </div>

        <div className="rounded-xl bg-background p-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-bold text-text-primary">
              مكونات الغرفة المجمعة
            </h3>
            <span className="text-[11px] font-medium text-primary">
              4 قطع أساسية
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {componentChips.map((chip) => (
              <Badge
                key={chip}
                className="bg-white px-2.5 py-1 text-[11px] font-medium text-text-secondary"
              >
                {chip}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-text-secondary">
          <span>دقة الغلاف: 2880 × 1800 px</span>
          <span>جاهزة للعرض الشبكي</span>
        </div>
      </div>
    </section>
  );
};
