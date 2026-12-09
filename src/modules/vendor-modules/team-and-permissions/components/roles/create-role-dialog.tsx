import { BtnV2 } from "@/shared/components/common";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui";
import { PermissionsField } from "../../atoms/create-role-dialog/permissions-field";
import { RoleTextFields } from "../../atoms/create-role-dialog/role-text-fields";
import { SectionHeading } from "../../atoms/create-role-dialog/section-heading";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  createRoleSchema,
  type CreateRoleValues,
} from "../../schemas/create-role.schema";

interface CreateRoleDialogProps {
  open: boolean;
  onClose: () => void;
}

export const CreateRoleDialog = ({ open, onClose }: CreateRoleDialogProps) => {
  const form = useForm<CreateRoleValues>({
    resolver: zodResolver(createRoleSchema),
    defaultValues: {
      name: "",
      description: "",
      permissions: [],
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
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>إنشاء دور جديد</DialogTitle>
          <DialogDescription>
            حدّد اسم الدور والصلاحيات التي سيتم منحها لأعضائه.
          </DialogDescription>
        </DialogHeader>

        {open && (
          <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
            <div className="space-y-4">
              <SectionHeading title="بيانات الدور" />
              <RoleTextFields control={form.control} />
            </div>

            <div className="space-y-4">
              <SectionHeading
                title="الصلاحيات المتاحة"
                hint="اختر الإجراءات المسموح بتنفيذها"
              />
              <PermissionsField control={form.control} />
            </div>

            <DialogFooter>
              <BtnV2 type="button" variant="white" onClick={onClose}>
                إلغاء
              </BtnV2>
              <BtnV2 type="submit">إنشاء الدور</BtnV2>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};
