import { useState } from "react";

import { BtnV2 } from "@/shared/components/common";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui";
import { ReplyField } from "../../atoms/review-dialog/reply-field";
import { ReviewSummary } from "../../atoms/review-dialog/review-summary";

import { Check, Info, Pencil, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  reviewReplySchema,
  type ReviewReplyValues,
} from "../../schemas/review-reply.schema";

import type { ReviewItem } from "../../types/reviews.types";

type ReviewDialogMode = "reply" | "view" | "edit";

interface ReviewDialogProps {
  review: ReviewItem | null;
  onClose: () => void;
}

export const ReviewDialog = ({ review, onClose }: ReviewDialogProps) => {
  const [mode, setMode] = useState<ReviewDialogMode>(
    review?.fullReply ? "view" : "reply",
  );

  const form = useForm<ReviewReplyValues>({
    resolver: zodResolver(reviewReplySchema),
    defaultValues: { reply: "" },
  });

  const onEditReply = () => {
    form.reset({ reply: review?.fullReply ?? "" });
    setMode("edit");
  };

  const onSubmit = () => {
    // UI phase only: no backend yet.
  };

  return (
    <Dialog
      open={review !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>تفاصيل التقييم</DialogTitle>
          <DialogDescription>
            اطلع على تقييم العميل ورد المعرض عليه.
          </DialogDescription>
        </DialogHeader>

        {review && (
          <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
            <ReviewSummary review={review} />

            {mode === "view" ? (
              <div className="space-y-2">
                <p className="text-sm font-bold text-text-primary">رد المعرض</p>
                <div className="rounded-xl border border-border-divider bg-white p-4">
                  <p className="text-sm leading-6 text-text-secondary">
                    {review.fullReply}
                  </p>
                </div>
              </div>
            ) : (
              <ReplyField control={form.control} />
            )}

            <p className="flex items-center gap-1.5 text-xs text-text-secondary">
              <Info className="size-3.5" />
              سيظهر ردك للعملاء باسم المعرض.
            </p>

            <DialogFooter>
              {mode === "view" ? (
                <>
                  <BtnV2 type="button" variant="white" onClick={onClose}>
                    إغلاق
                  </BtnV2>
                  <BtnV2 type="button" onClick={onEditReply}>
                    <Pencil className="size-4" />
                    تعديل الرد
                  </BtnV2>
                </>
              ) : mode === "edit" ? (
                <>
                  <BtnV2
                    type="button"
                    variant="white"
                    onClick={() => setMode("view")}
                  >
                    إلغاء
                  </BtnV2>
                  <BtnV2 type="submit">
                    <Check className="size-4" />
                    حفظ التعديلات
                  </BtnV2>
                </>
              ) : (
                <>
                  <BtnV2 type="button" variant="white" onClick={onClose}>
                    إلغاء
                  </BtnV2>
                  <BtnV2 type="submit">
                    <Send className="size-4" />
                    نشر الرد
                  </BtnV2>
                </>
              )}
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};
