import { Badge } from "@/shared/components/ui";

import { roomPreview } from "../../data/create-room.data";

interface RoomPreviewHeaderProps {
  title: string;
}

export const RoomPreviewHeader = ({ title }: RoomPreviewHeaderProps) => {
  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-bold text-text-primary">{title}</h2>
        <Badge className="bg-primary/10 text-primary">مباشر</Badge>
      </div>

      <img
        src={roomPreview.image}
        alt={roomPreview.title}
        className="mt-4 aspect-4/3 w-full rounded-xl object-cover"
      />

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="rounded-md bg-background px-2 py-1 font-medium text-text-secondary">
          {roomPreview.categoryLabel}
        </span>
        <span className="text-text-secondary">{roomPreview.code}</span>
      </div>

      <h3 className="mt-2 font-bold text-text-primary">{roomPreview.title}</h3>
    </>
  );
};
