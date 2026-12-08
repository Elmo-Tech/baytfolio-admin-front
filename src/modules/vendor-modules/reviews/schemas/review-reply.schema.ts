import { z } from "zod";

export const reviewReplySchema = z.object({
  reply: z.string().min(1, "رد المعرض مطلوب").max(500, "الرد بحد أقصى 500 حرف"),
});

export type ReviewReplyValues = z.infer<typeof reviewReplySchema>;
