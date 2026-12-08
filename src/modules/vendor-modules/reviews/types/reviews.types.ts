export interface SelectOption {
  value: string;
  label: string;
}

export type ReviewTargetType = "room" | "showroom";

export type ReviewReplyStatus = "replied" | "unreplied";

export interface ReviewItem {
  id: number;
  rating: number;
  customer: string;
  initials: string;
  targetType: ReviewTargetType;
  targetName: string;
  replyStatus: ReviewReplyStatus;
  date: string;
  text: string;
  reply?: string;
  fullText: string;
  fullReply?: string;
}
