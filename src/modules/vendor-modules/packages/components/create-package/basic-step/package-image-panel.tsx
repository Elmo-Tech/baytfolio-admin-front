import { BtnV2 } from "@/shared/components/common";
import { Badge } from "@/shared/components/ui";

import { RefreshCw, Trash2 } from "lucide-react";

import { packageMainImage } from "../../../data/create-package.data";

export const PackageImagePanel = () => {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold text-text-primary">
          الصورة الرئيسية
          <span className="text-destructive"> *</span>
        </p>
        <span className="text-[11px] text-text-secondary">
          استخدم صورة أفقية واضحة للباقة.
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-4 rounded-xl border border-border-divider bg-background p-4">
        <div className="relative shrink-0">
          <img
            src={packageMainImage.image}
            alt="الصورة الرئيسية للباقة"
            className="h-28 w-44 rounded-lg object-cover"
          />
          <Badge className="absolute bottom-2 inset-s-2 bg-brand-navy text-primary-foreground">
            الصورة الرئيسية
          </Badge>
        </div>

        <div className="flex-1 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-bold text-text-primary">
              {packageMainImage.fileName}
            </p>
            <Badge className="bg-white text-text-secondary">
              {packageMainImage.fileSize}
            </Badge>
          </div>

          <p className="text-xs leading-5 text-text-secondary">
            {packageMainImage.dimensionsNote}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <BtnV2 type="button" variant="white">
              <RefreshCw className="size-4" />
              استبدال الصورة
            </BtnV2>
            <BtnV2 type="button" variant="white" className="text-destructive">
              <Trash2 className="size-4" />
              حذف الصورة
            </BtnV2>
          </div>
        </div>
      </div>
    </div>
  );
};
