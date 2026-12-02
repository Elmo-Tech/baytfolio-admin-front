import type { LucideIcon } from "lucide-react";

export type GeneralSettingsTabKey = "platform" | "content" | "notifications";

export interface PlatformSettingsValues {
  platformNameAr: string;
  platformNameEn: string;
  officialEmail: string;
  defaultCurrency: string;
  defaultLanguage: string;
  contractDurationMonths: number;
  renewalReminderDays: number;
  dailyPromotionPrice: number;
  requireAdminReview: boolean;
  acceptWebJoinRequests: boolean;
}

export type PublishingMode = "live-with-post-review" | "pre-review";

export interface ContentSettingsValues {
  minRoomImages: number;
  maxRoomImages: number;
  requireItemPricing: boolean;
  requireProductDimensions: boolean;
  minRoomDescriptionLength: number;
  minBundleRooms: number;
  maxBundleRooms: number;
  bundleDiscountPolicy: string;
  minBundleSavingPercent: number;
  showLiveStockStatus: boolean;
  maxImageSizeMb: number;
  watermarkPolicy: string;
  allowedFormats: string[];
  publishingMode: PublishingMode;
  autoSuspendReportThreshold: number;
  bannedWordsFilterEnabled: boolean;
}

export interface NotificationsSettingsValues {
  smtpHost: string;
  senderIdentity: string;
  selectedTemplate: string;
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface NotificationEventChannels {
  push: boolean;
  email: boolean;
  sms: boolean;
}

export interface NotificationEvent {
  key: string;
  title: string;
  description: string;
  channels: NotificationEventChannels;
  recipientsTitle: string;
  recipientsDetail: string;
  status: string;
}

export type DeliveryChannel = "email" | "sms" | "push";

export interface DeliveryAttempt {
  key: string;
  channel: DeliveryChannel;
  title: string;
  meta: string;
  recipient: string;
  statusLabel: string;
  timeAgo: string;
}

export interface ImageFormatOption {
  key: string;
  label: string;
  description: string;
}

export interface PublishingModeOption {
  value: PublishingMode;
  title: string;
  description: string;
  footnote: string;
}

export interface SettingsTabDefinition {
  value: GeneralSettingsTabKey;
  label: string;
  icon: LucideIcon;
  showActiveDot?: boolean;
}

export interface SectionPresentation {
  icon: LucideIcon;
  badgeClassName: string;
}
