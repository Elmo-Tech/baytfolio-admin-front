import { Badge } from "@/shared/components/ui";

import { GripVertical, RefreshCw, Star, Trash2 } from "lucide-react";

import type { RoomImage } from "../../../types/rooms.types";
import { BtnV2 } from "@/shared/components/common";

interface RoomImageCardProps {
  roomImage: RoomImage;
}

export const RoomImageCard = ({ roomImage }: RoomImageCardProps) => {
  return (
    <article
      className={`relative overflow-hidden rounded-xl ${
        roomImage.isCover ? "sm:col-span-2" : ""
      }`}
    >
      <img
        src={roomImage.image}
        alt={roomImage.caption}
        className="aspect-4/3 w-full object-cover"
      />

      {roomImage.isCover && (
        <Badge className="absolute inset-s-3 top-3 gap-1 bg-brand-navy text-primary-foreground">
          <Star className="size-3.5" />
          الصورة الرئيسية للغلاف
        </Badge>
      )}

      <span className="absolute inset-e-3 top-3 flex size-8 items-center justify-center rounded-lg bg-white/85 text-text-secondary">
        <GripVertical className="size-4" />
      </span>

      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 to-transparent p-4 pt-10 text-white">
        <p className="text-sm font-bold">{roomImage.caption}</p>
        {roomImage.meta && (
          <p className="mt-0.5 text-[11px] text-white/80">{roomImage.meta}</p>
        )}

        <div className="mt-3 flex items-center gap-2">
          <BtnV2
            type="button"
            size={"icon"}
            variant={"destructive"}
            aria-label={`حذف ${roomImage.caption}`}
            className="bg-destructive hover:bg-destructive/90 text-white px-5"
          >
            <Trash2 />
          </BtnV2>
          <BtnV2
            type="button"
            size="lg"
            className=" bg-white/20 hover:bg-bg-white/20 px-3 text-xs font-medium backdrop-blur"
          >
            {roomImage.isCover ? (
              <>
                <RefreshCw className="size-3.5" />
                استبدال
              </>
            ) : (
              <>
                <Star className="size-3.5" />
                تعيين كرئيسية
              </>
            )}
          </BtnV2>
        </div>
      </div>
    </article>
  );
};
