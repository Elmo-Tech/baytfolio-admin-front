export interface SelectOption {
  value: string;
  label: string;
}

export type PromotionItemType = "room" | "package";

export type PromotionType = "banner" | "featured";

export type PromotionRequestStatus =
  "pending" | "active" | "rejected" | "expired";

export interface PromotionItemOption {
  code: string;
  name: string;
  image: string;
}

export interface PromotionRequest {
  id: number;
  itemName: string;
  itemCode: string;
  itemImage: string;
  itemType: PromotionItemType;
  status: PromotionRequestStatus;
  promotionType: PromotionType;
  days: number;
  pricePerDay: string;
  total: string;
  submittedDate: string;
  startDate?: string;
  endDate?: string;
  note?: string;
}
