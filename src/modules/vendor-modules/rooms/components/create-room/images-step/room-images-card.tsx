import { SectionCard } from "../../../atoms/create-room/section-card";
import { RoomImageCard } from "./room-image-card";

import { CloudUpload, ImagePlus, Plus } from "lucide-react";

import { roomImages } from "../../../data/room-media.data";

export const RoomImagesCard = () => {
  return (
    <SectionCard
      icon={ImagePlus}
      title="صور الغرفة"
      description="ارفع صوراً معمارية واضحة للغرفة من زوايا متعددة لإبراز التفاصيل للعميل بدقة عالية."
      badge="4 صور مرفوعة"
      details={
        <span className="text-[11px] font-semibold text-text-secondary">
          دقة الصور الموصى بها: 2400 × 1600 بكسل
        </span>
      }
    >
      <div className="flex flex-col items-center rounded-xl border border-dashed border-border bg-background/60 px-5 py-8 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CloudUpload className="size-6" />
        </span>
        <p className="mt-3 text-sm font-bold text-text-primary">
          اسحب الصور وأفلتها هنا أو{" "}
          <span className="text-primary underline">استعرض ملفات جهازك</span>
        </p>
        <p className="mt-1 text-[11px] text-text-secondary">
          JPG, PNG, WEBP — الحد الأقصى 15 ميجابايت لكل صورة
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {roomImages.map((roomImage) => (
          <RoomImageCard key={roomImage.id} roomImage={roomImage} />
        ))}

        <div className="flex aspect-4/3 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-background/60 px-4 text-center">
          <span className="flex size-10 items-center justify-center rounded-full bg-white text-text-primary">
            <Plus className="size-5" />
          </span>
          <span className="mt-3 text-sm font-bold text-text-primary">
            + إضافة لقطة زاوية جديدة
          </span>
          <span className="mt-1 text-[11px] text-text-secondary">
            تفاصيل الخشب، الخامات، أو الإنارة
          </span>
        </div>
      </div>
    </SectionCard>
  );
};
