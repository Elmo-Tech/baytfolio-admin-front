import { BtnV2 } from "@/shared/components/common";
import { Badge } from "@/shared/components/ui";

import { Boxes, Plus, Pencil, Trash2, GripVertical } from "lucide-react";

import { SectionCard } from "../../../atoms/create-room/section-card";
import { roomComponents } from "../../../data/room-media.data";
import { AddComponentDialog } from "./add-component-dialog";

export const RoomComponentsCard = () => {
  return (
    <SectionCard
      icon={Boxes}
      title="مكونات الغرفة"
      description="أضف القطع الرئيسية التي تشملها الغرفة وحدد تفاصيل كل قطعة."
      badge="4 مكونات"
      details={
        <AddComponentDialog>
          <BtnV2 type="button">
            <Plus />
            إضافة مكون
          </BtnV2>
        </AddComponentDialog>
      }
    >
      <div className="space-y-3">
        {roomComponents.map((component) => (
          <article
            key={component.id}
            className="rounded-xl border border-border-subtle bg-background/60 p-4 flex items-center gap-3"
          >
            <GripVertical className="size-5 min-w-5" />

            <div className="flex-1">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold text-text-primary">
                    {component.name}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-medium text-primary">
                    الكمية: {component.quantity}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <BtnV2
                    type="button"
                    size={"icon-sm"}
                    variant={"white"}
                    aria-label={`تعديل ${component.name}`}
                    className="px-3"
                  >
                    <Pencil className="size-4" />
                  </BtnV2>
                  <BtnV2
                    type="button"
                    size={"icon-sm"}
                    variant={"white"}
                    aria-label={`حذف ${component.name}`}
                    className="text-destructive px-3"
                  >
                    <Trash2 className="size-4" />
                  </BtnV2>
                </div>
              </div>

              <p className="mt-2 text-xs leading-5 text-text-secondary">
                {component.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {component.attributes.map((attribute) => (
                  <Badge
                    key={attribute}
                    className="bg-white px-2.5 py-1 text-[11px] font-medium text-text-secondary"
                  >
                    {attribute}
                  </Badge>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </SectionCard>
  );
};
