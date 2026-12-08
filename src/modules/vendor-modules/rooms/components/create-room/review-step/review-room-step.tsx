import { ReviewBasicCard } from "./review-basic-card";
import { ReviewImagesCard } from "./review-images-card";
import { ReviewPriceCard } from "./review-price-card";

import type { CreateRoomStepKey } from "../../../types/rooms.types";

interface ReviewRoomStepProps {
  onStepChange: (step: CreateRoomStepKey) => void;
}

export const ReviewRoomStep = ({ onStepChange }: ReviewRoomStepProps) => {
  return (
    <div className="grid items-start gap-4 lg:grid-cols-2">
      <div className="space-y-4">
        <ReviewBasicCard onEdit={() => onStepChange("basic")} />
        <ReviewPriceCard onEdit={() => onStepChange("price")} />
      </div>
      <ReviewImagesCard onEdit={() => onStepChange("images")} />
    </div>
  );
};
