export type CreatePackageStepKey = "basic" | "contents" | "review";

export type PackageStatus = "published" | "unpublished";

export interface SelectOption {
  value: string;
  label: string;
}

export interface PackageListItem {
  id: string;
  name: string;
  code: string;
  image: string;
  roomsCount: number;
  price: string;
  status: PackageStatus;
  updatedAt: string;
}

export interface PackageRoomItem {
  id: string;
  name: string;
  sku: string;
  image: string;
  category?: string;
  price: string;
  status: PackageStatus;
  isSelected?: boolean;
  isAlreadyAdded?: boolean;
}

export interface CreatePackageValues {
  name: string;
  sku: string;
  about: string;
  price: number;
}
