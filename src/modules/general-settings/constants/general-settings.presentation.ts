import {
  AtSign,
  Bell,
  Camera,
  Globe,
  Handshake,
  Image,
  Layers,
  Mail,
  MessageSquareText,
  MonitorSmartphone,
  Ruler,
  ShieldCheck,
  ShieldAlert,
  Tag,
} from "lucide-react";

import type {
  DeliveryChannel,
  PublishingMode,
  SectionPresentation,
} from "../types/general-settings.types";

export const sectionPresentation: Record<string, SectionPresentation> = {
  identity: {
    icon: MonitorSmartphone,
    badgeClassName: "bg-badge-info-bg text-badge-info-fg",
  },
  joining: {
    icon: Handshake,
    badgeClassName: "bg-status-pending-bg text-status-pending-fg",
  },
  roomPolicy: {
    icon: Image,
    badgeClassName: "bg-muted text-text-secondary",
  },
  bundle: {
    icon: Layers,
    badgeClassName: "bg-badge-info-bg text-badge-info-fg",
  },
  media: {
    icon: Camera,
    badgeClassName: "bg-status-pending-bg text-status-pending-fg",
  },
  governance: {
    icon: ShieldAlert,
    badgeClassName: "bg-status-suspended-bg text-status-suspended-fg",
  },
};

export const togglePresentation: Record<string, { icon: typeof ShieldCheck }> =
  {
    requireAdminReview: { icon: ShieldCheck },
    acceptWebJoinRequests: { icon: Globe },
    requireItemPricing: { icon: Tag },
    requireProductDimensions: { icon: Ruler },
  };

export const eventDotClassNames: Record<string, string> = {
  "showroom-join-request": "bg-amber-500",
  "showroom-approved": "bg-emerald-500",
  "contract-expiry-near": "bg-amber-500",
  "promotion-request-review": "bg-primary",
  "room-suspended-reports": "bg-red-500",
};

export const deliveryChannelPresentation: Record<
  DeliveryChannel,
  { icon: typeof Mail; label: string }
> = {
  email: { icon: Mail, label: "Email" },
  sms: { icon: MessageSquareText, label: "SMS" },
  push: { icon: Bell, label: "Push" },
};

export const publishingModeFootnoteClassNames: Record<PublishingMode, string> =
  {
    "live-with-post-review": "text-emerald-600",
    "pre-review": "text-text-secondary",
  };

export const gatewayIcon = AtSign;
