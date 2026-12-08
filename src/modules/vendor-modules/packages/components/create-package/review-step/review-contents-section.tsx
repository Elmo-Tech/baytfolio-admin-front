import { Badge } from "@/shared/components/ui";
import { PackageRoomRow } from "../../../atoms/create-package/package-room-row";
import { ReviewSectionHeader } from "./review-section-header";

import { TriangleAlert } from "lucide-react";

import { reviewPackageRooms } from "../../../data/package-rooms.data";

interface ReviewContentsSectionProps {
  onEdit: () => void;
}

export const ReviewContentsSection = ({
  onEdit,
}: ReviewContentsSectionProps) => {
  return (
    <div className="space-y-3">
      <ReviewSectionHeader
        title="محتويات الباقة"
        badge={
          <Badge className="bg-primary/10 text-primary">3 غرف مختارة</Badge>
        }
        onEdit={onEdit}
      />

      <div className="space-y-3">
        {reviewPackageRooms.map((room) => (
          <PackageRoomRow key={room.id} room={room} />
        ))}
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-border-divider bg-background px-4 py-3 text-xs leading-5 text-text-secondary">
        <TriangleAlert className="size-4 shrink-0" />
        توجد غرفة غير منشورة داخل الباقة. انشرها أو أزلها قبل نشر الباقة.
      </div>
    </div>
  );
};
