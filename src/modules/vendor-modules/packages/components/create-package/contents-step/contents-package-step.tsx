import { Badge } from "@/shared/components/ui";
import { BtnV2 } from "@/shared/components/common";
import { PackageRoomRow } from "../../../atoms/create-package/package-room-row";
import { SectionCard } from "../../../atoms/create-package/section-card";
import { TextField } from "../../../atoms/create-package/text-field";
import { AddRoomsDialog } from "./add-rooms-dialog";

import { Info, Layers, PiggyBank, Plus } from "lucide-react";

import type { UseFormReturn } from "react-hook-form";

import { selectedPackageRooms } from "../../../data/package-rooms.data";

import type { CreatePackageValues } from "../../../types/packages.types";

interface ContentsPackageStepProps {
  form: UseFormReturn<CreatePackageValues>;
}

export const ContentsPackageStep = ({ form }: ContentsPackageStepProps) => {
  return (
    <SectionCard
      icon={Layers}
      title="محتويات الباقة"
      badge="3 غرف مختارة"
      description="اختر الغرف التي تتضمنها هذه الباقة."
      details={
        <AddRoomsDialog>
          <BtnV2 type="button">
            <Plus className="size-4" />
            إضافة غرفة
          </BtnV2>
        </AddRoomsDialog>
      }
    >
      <div className="space-y-3">
        {selectedPackageRooms.map((room) => (
          <PackageRoomRow key={room.id} room={room} removable />
        ))}
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-border-divider bg-background px-4 py-3 text-xs leading-5 text-text-secondary">
        <Info className="size-4 shrink-0" />
        يجب إضافة غرفتين منشورتين وصالحتين على الأقل قبل نشر الباقة.
      </div>

      <div className="space-y-4 border-t border-border-divider pt-6">
        <div>
          <h3 className="text-base font-bold text-text-primary">
            تسعير الباقة
          </h3>
          <p className="mt-0.5 text-xs leading-5 text-text-secondary">
            حدد السعر الذي سيظهر للعملاء عند استعراض الباقة.
          </p>
        </div>

        <div className="grid items-end gap-4 sm:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-bold text-text-primary">
              إجمالي أسعار الغرف
            </p>
            <div className="flex h-11 items-center justify-between rounded-xl border border-border-divider bg-background px-4">
              <span className="text-xs text-text-secondary">
                مجموع الأسعار الفردية
              </span>
              <span className="font-bold text-text-primary">
                240,000 <span className="text-[11px] font-medium">ج.م</span>
              </span>
            </div>
          </div>

          <TextField
            control={form.control}
            name="price"
            label="سعر الباقة"
            required
            numeric
            endAddon={<span className="text-text-secondary">ج.م</span>}
          />
        </div>

        <Badge className="gap-1.5 bg-success/10 px-3 py-1.5 text-success">
          <PiggyBank className="size-4" />
          التوفير: 239,800 ج.م (100%)
        </Badge>
      </div>
    </SectionCard>
  );
};
