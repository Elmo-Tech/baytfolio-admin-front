import { Archive, BadgeCheck, DoorOpen, Megaphone } from "lucide-react";

import type {
  PromotionItemType,
  PromotionRequestStatus,
  PromotionType,
  SelectOption,
} from "../types/promotions.types";

export const promotionFilterOptions = {
  status: [
    { value: "all", label: "كل الحالات" },
    { value: "pending", label: "بانتظار المراجعة" },
    { value: "active", label: "نشط" },
    { value: "rejected", label: "مرفوض" },
    { value: "expired", label: "منتهي" },
  ] satisfies SelectOption[],
  itemType: [
    { value: "all", label: "كل الأنواع" },
    { value: "room", label: "غرفة" },
    { value: "package", label: "باقة تجهيز" },
  ] satisfies SelectOption[],
};

export const itemTypePresentation: Record<
  PromotionItemType,
  { label: string; className: string }
> = {
  room: { label: "غرفة", className: "bg-muted text-text-secondary" },
  package: { label: "باقة تجهيز", className: "bg-muted text-text-secondary" },
};

export const requestStatusPresentation: Record<
  PromotionRequestStatus,
  { label: string; className: string; dotClassName: string }
> = {
  pending: {
    label: "بانتظار المراجعة",
    className: "bg-badge-warning-bg text-badge-warning-fg",
    dotClassName: "bg-badge-warning-fg",
  },
  active: {
    label: "نشط",
    className: "bg-success/10 text-success",
    dotClassName: "bg-success",
  },
  rejected: {
    label: "مرفوض",
    className: "bg-destructive/10 text-destructive",
    dotClassName: "bg-destructive",
  },
  expired: {
    label: "منتهي",
    className: "bg-muted text-text-secondary",
    dotClassName: "bg-text-secondary",
  },
};

export const itemTypeOptions = [
  { value: "room", label: "غرفة", icon: DoorOpen },
  { value: "package", label: "باقة تجهيز", icon: Archive },
] as const;

export const promotionTypeOptions = [
  { value: "banner", label: "بنر إعلاني", icon: Megaphone },
  { value: "featured", label: "منتج مميز", icon: BadgeCheck },
] as const;

export const promotionTypePresentation: Record<
  PromotionType,
  { label: string; icon: typeof Megaphone }
> = {
  banner: { label: "بنر إعلاني", icon: Megaphone },
  featured: { label: "منتج مميز", icon: BadgeCheck },
};
