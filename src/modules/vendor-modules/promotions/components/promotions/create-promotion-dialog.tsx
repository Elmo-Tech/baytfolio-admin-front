import { BtnV2 } from "@/shared/components/common";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui";
import { DaysField } from "../../atoms/create-promotion-dialog/days-field";
import { ItemPickerField } from "../../atoms/create-promotion-dialog/item-picker-field";
import { SegmentedField } from "../../atoms/create-promotion-dialog/segmented-field";

import { Info, Send, Wallet } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  itemTypeOptions,
  promotionTypeOptions,
} from "../../constants/promotions.constants";
import {
  createPromotionSchema,
  type CreatePromotionValues,
} from "../../schemas/create-promotion.schema";

import type { PromotionItemType } from "../../types/promotions.types";

interface CreatePromotionDialogProps {
  itemType: PromotionItemType | null;
  onItemTypeChange: (itemType: PromotionItemType) => void;
  onClose: () => void;
}

export const CreatePromotionDialog = ({
  itemType,
  onItemTypeChange,
  onClose,
}: CreatePromotionDialogProps) => {
  const form = useForm<CreatePromotionValues>({
    resolver: zodResolver(createPromotionSchema),
    defaultValues: {
      itemType: itemType ?? "room",
      itemIds: itemType === "package" ? ["PKG-MOD-101"] : [],
      promotionType: "banner",
      days: 7,
    },
  });

  const onSubmit = () => {
    // UI phase only: no backend yet.
  };

  return (
    <Dialog
      open={itemType !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>طلب ترويج جديد</DialogTitle>
          <DialogDescription>
            اختر العنصر ونوع الترويج والمدة المطلوبة، ثم أرسل طلبك للمراجعة.
          </DialogDescription>
        </DialogHeader>

        {itemType && (
          <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
            <SegmentedField
              control={form.control}
              name="itemType"
              label="نوع العنصر"
              options={itemTypeOptions}
              onValueChange={(value) => {
                const nextType = value as PromotionItemType;
                form.setValue(
                  "itemIds",
                  nextType === "package" ? ["PKG-MOD-101"] : [],
                );
                onItemTypeChange(nextType);
              }}
            />

            <ItemPickerField control={form.control} itemType={itemType} />

            <SegmentedField
              control={form.control}
              name="promotionType"
              label="نوع الترويج"
              options={promotionTypeOptions}
            />

            <DaysField control={form.control} />

            <div className="flex items-center justify-between rounded-xl bg-background px-4 py-3">
              <span className="flex items-center gap-2 text-sm font-bold text-text-primary">
                <Wallet className="size-4" />
                الإجمالي
              </span>
              <span className="text-lg font-bold text-text-primary">
                1,750 ج.م
              </span>
            </div>

            <p className="flex items-center gap-1.5 text-xs text-text-secondary">
              <Info className="size-3.5" />
              سيُرسل طلب الترويج إلى إدارة BaytFolio للمراجعة.
            </p>

            <DialogFooter>
              <BtnV2 type="button" variant="white" onClick={onClose}>
                إلغاء
              </BtnV2>
              <BtnV2 type="submit">
                <Send className="size-4" />
                إرسال طلب الترويج
              </BtnV2>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};
