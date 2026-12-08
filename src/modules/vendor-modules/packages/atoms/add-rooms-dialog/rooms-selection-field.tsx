import { Badge, Checkbox, FieldError } from "@/shared/components/ui";
import { StatusBadge } from "../packages/package-badges";

import { Controller, type Control } from "react-hook-form";

import { availablePackageRooms } from "../../data/package-rooms.data";
import type { AddPackageRoomsValues } from "../../schemas/add-package-rooms.schema";

interface RoomsSelectionFieldProps {
  control: Control<AddPackageRoomsValues>;
}

export const RoomsSelectionField = ({ control }: RoomsSelectionFieldProps) => (
  <Controller
    control={control}
    name="selectedRoomIds"
    render={({ field, fieldState }) => (
      <>
        <div className="space-y-3">
          {availablePackageRooms.map((room) => (
            <div
              key={room.id}
              className={`flex flex-wrap items-center gap-3 rounded-xl border border-border-divider bg-background px-4 py-3 ${
                room.isAlreadyAdded ? "opacity-60" : ""
              }`}
            >
              {room.isAlreadyAdded ? (
                <Badge className="bg-white text-text-secondary">
                  مضافة بالفعل
                </Badge>
              ) : (
                <Checkbox
                  checked={field.value.includes(room.id)}
                  onCheckedChange={(checked) => {
                    field.onChange(
                      checked
                        ? [...field.value, room.id]
                        : field.value.filter((id) => id !== room.id),
                    );
                  }}
                  aria-label={`اختيار ${room.name}`}
                  className="size-5"
                />
              )}

              <img
                src={room.image}
                alt={room.name}
                className="size-12 shrink-0 rounded-lg object-cover"
              />

              <div className="min-w-0 flex-1">
                <p className="font-bold text-text-primary">{room.name}</p>
                <p className="mt-0.5 text-[11px] text-text-secondary">
                  SKU: {room.sku}
                </p>
              </div>

              {room.category && (
                <Badge className="bg-white text-text-secondary">
                  {room.category}
                </Badge>
              )}

              <p className="font-bold text-text-primary">
                {room.price}{" "}
                <span className="text-[11px] font-medium">ج.م</span>
              </p>

              <StatusBadge status={room.status} />
            </div>
          ))}
        </div>
        <FieldError errors={[fieldState.error]} />
      </>
    )}
  />
);
