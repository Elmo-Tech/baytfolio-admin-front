import { useState, type ReactNode } from "react";

import { BtnV2 } from "@/shared/components/common";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui";
import { CategoryField } from "../../../atoms/add-rooms-dialog/category-field";
import { RoomsSelectionField } from "../../../atoms/add-rooms-dialog/rooms-selection-field";
import { SearchField } from "../../../atoms/add-rooms-dialog/search-field";

import { Plus } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { availablePackageRooms } from "../../../data/package-rooms.data";
import {
  addPackageRoomsSchema,
  type AddPackageRoomsValues,
} from "../../../schemas/add-package-rooms.schema";

const initialFormValues: AddPackageRoomsValues = {
  search: "",
  category: "all",
  selectedRoomIds: availablePackageRooms
    .filter((room) => room.isSelected && !room.isAlreadyAdded)
    .map((room) => room.id),
};

interface AddRoomsDialogProps {
  children: ReactNode;
}

export const AddRoomsDialog = ({ children }: AddRoomsDialogProps) => {
  const [open, setOpen] = useState(false);
  const form = useForm<AddPackageRoomsValues>({
    resolver: zodResolver(addPackageRoomsSchema),
    defaultValues: initialFormValues,
  });
  const selectedRoomIds = useWatch({
    control: form.control,
    name: "selectedRoomIds",
  });

  const onSubmit = () => {
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>إضافة غرف إلى الباقة</DialogTitle>
          <DialogDescription>
            اختر الغرف التي تريد تضمينها في هذه الباقة.
          </DialogDescription>
        </DialogHeader>

        <form
          className="space-y-4"
          onSubmit={form.handleSubmit(onSubmit)}
          noValidate
        >
          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <SearchField control={form.control} />
            <div className="sm:w-56">
              <CategoryField control={form.control} />
            </div>
          </div>

          <p className="text-xs font-medium text-text-secondary">4 نتائج</p>

          <RoomsSelectionField control={form.control} />

          <DialogFooter>
            <DialogClose asChild>
              <BtnV2 type="button" variant="white">
                إلغاء
              </BtnV2>
            </DialogClose>
            <BtnV2 type="submit">
              <Plus className="size-4" />
              إضافة المحدد ({selectedRoomIds.length})
            </BtnV2>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
