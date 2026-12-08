export type CreateRoomStepKey = "basic" | "images" | "price" | "review";

export type RoomAvailability = "available" | "unavailable";

export type RoomStatus = "published" | "unpublished";

export type DiscountType = "none" | "fixed" | "percentage";

export interface SelectOption {
  value: string;
  label: string;
}

export interface RoomListItem {
  id: string;
  name: string;
  code: string;
  image: string;
  category: string;
  subcategory?: string;
  price: string;
  availability: RoomAvailability;
  status: RoomStatus;
  updatedAt: string;
}

export interface RoomImage {
  id: string;
  image: string;
  caption: string;
  meta?: string;
  isCover?: boolean;
}

export interface RoomComponentItem {
  id: string;
  name: string;
  quantity: number;
  description: string;
  attributes: string[];
}

export interface CreateRoomValues {
  name: string;
  category: string;
  subcategory: string;
  sku: string;
  warranty: string;
  about: string;
  price: number;
  discountType: DiscountType;
  discountValue: number;
  availability: RoomAvailability;
  preparationDays: number;
}
