import type { ReactNode } from "react";

import { BtnV2, Textarea } from "@/shared/components/common";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Field,
  FieldLabel,
  Input,
} from "@/shared/components/ui";
import { ComponentProperties } from "../../../atoms/create-room/component-properties";

import { Box, Check, Minus, Plus } from "lucide-react";

import { roomImages } from "../../../data/room-media.data";

interface AddComponentDialogProps {
  children: ReactNode;
}

export const AddComponentDialog = ({ children }: AddComponentDialogProps) => {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl bg-brand-navy text-primary-foreground">
              <Box className="size-5" />
            </span>
            <div>
              <DialogTitle>إضافة مكوّن جديد للغرفة</DialogTitle>
              <DialogDescription>
                أدخل مواصفات القطعة لإضافتها لتجهيز الغرفة
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-5">
          <Field>
            <FieldLabel htmlFor="component-name">
              اسم القطعة
              <span className="text-destructive">*</span>
            </FieldLabel>
            <Input
              id="component-name"
              placeholder="مثال: سرير King Size، كومودينو جانبي، تسريحة..."
            />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field>
              <FieldLabel>
                الكمية
                <span className="text-destructive">*</span>
              </FieldLabel>
              <div className="flex h-11 items-center justify-between rounded-xl border border-border bg-background px-2">
                <BtnV2
                  type="button"
                  variant="none"
                  aria-label="زيادة الكمية"
                  className="size-8! rounded-lg hover:bg-white"
                >
                  <Plus className="size-4" />
                </BtnV2>
                <span className="font-bold text-text-primary">1</span>
                <BtnV2
                  type="button"
                  variant="none"
                  aria-label="تقليل الكمية"
                  className="size-8! rounded-lg hover:bg-white"
                >
                  <Minus className="size-4" />
                </BtnV2>
              </div>
            </Field>

            <Field>
              <FieldLabel>صورة القطعة</FieldLabel>
              <BtnV2
                type="button"
                variant="none"
                className="h-11! w-full! justify-start gap-3 rounded-xl border border-border bg-background px-3! text-sm font-medium text-text-primary hover:bg-background"
              >
                <img
                  src={roomImages[0].image}
                  alt=""
                  className="size-8 rounded-md object-cover"
                />
                تبديل الصورة المرجعية
              </BtnV2>
            </Field>
          </div>

          <Field>
            <div className="flex items-center justify-between">
              <FieldLabel htmlFor="component-description">وصف مختصر</FieldLabel>
              <span className="text-[11px] text-text-secondary">اختياري</span>
            </div>
            <Textarea
              id="component-description"
              placeholder="وصف اختياري للمواصفات أو خامات القطعة..."
              className="min-h-20"
            />
          </Field>

          <ComponentProperties />
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <BtnV2 type="button" variant="white">
              إلغاء
            </BtnV2>
          </DialogClose>
          <DialogClose asChild>
            <BtnV2 type="button">
              <Check className="size-4" />
              حفظ المكوّن
            </BtnV2>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
