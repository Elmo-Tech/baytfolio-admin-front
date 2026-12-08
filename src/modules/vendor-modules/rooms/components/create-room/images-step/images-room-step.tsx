import { RoomComponentsCard } from "./room-components-card";
import { RoomImagesCard } from "./room-images-card";

export const ImagesRoomStep = () => {
  return (
    <div className="space-y-4">
      <RoomImagesCard />
      <RoomComponentsCard />
    </div>
  );
};
