import { z } from "zod";

export const addPackageRoomsSchema = z.object({
  search: z.string(),
  category: z.string(),
  selectedRoomIds: z.array(z.string()).min(1, "اختر غرفة واحدة على الأقل"),
});

export type AddPackageRoomsValues = z.infer<typeof addPackageRoomsSchema>;
