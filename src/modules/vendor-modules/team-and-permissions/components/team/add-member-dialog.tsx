import { BtnV2 } from "@/shared/components/common";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui";
import { MemberPhotoSection } from "../../atoms/add-member-dialog/member-photo-section";
import { MemberRoleField } from "../../atoms/add-member-dialog/member-role-field";
import { MemberStatusField } from "../../atoms/add-member-dialog/member-status-field";
import { MemberTextField } from "../../atoms/add-member-dialog/member-text-field";

import { Check, UserPlus } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  addMemberSchema,
  type AddMemberValues,
} from "../../schemas/add-member.schema";

interface AddMemberDialogProps {
  open: boolean;
  onClose: () => void;
}

export const AddMemberDialog = ({ open, onClose }: AddMemberDialogProps) => {
  const form = useForm<AddMemberValues>({
    resolver: zodResolver(addMemberSchema),
    defaultValues: {
      name: "",
      email: "",
      role: "manager",
      status: "active",
    },
  });

  const onSubmit = () => {
    // UI phase only: no backend yet.
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader className="flex-row items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-background text-text-primary">
            <UserPlus className="size-5" />
          </span>
          <div className="space-y-1">
            <DialogTitle>إضافة عضو جديد</DialogTitle>
            <DialogDescription>
              أدخل بيانات العضو لتضمينه في فريق العمل
            </DialogDescription>
          </div>
        </DialogHeader>

        {open && (
          <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
            <MemberPhotoSection />

            <MemberTextField
              control={form.control}
              name="name"
              label="الاسم الكامل"
              placeholder="مثال: عبد الله السالم"
            />

            <MemberTextField
              control={form.control}
              name="email"
              label="البريد الإلكتروني"
              placeholder="name@showroom.sa"
              type="email"
            />

            <MemberRoleField control={form.control} />

            <MemberStatusField control={form.control} />

            <DialogFooter>
              <BtnV2 type="button" variant="white" onClick={onClose}>
                إلغاء
              </BtnV2>
              <BtnV2 type="submit">
                <Check className="size-4" />
                إضافة العضو
              </BtnV2>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};
