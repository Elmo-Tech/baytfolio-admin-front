import type {
  PlatformSettingsValues,
  SelectOption,
} from "../types/general-settings.types";

export const platformSettingsDefaults: PlatformSettingsValues = {
  platformNameAr: "BaytFolio — بيت فوليو",
  platformNameEn: "BaytFolio Platform",
  officialEmail: "support@baytfolio.com",
  defaultCurrency: "EGP",
  defaultLanguage: "ar-rtl",
  contractDurationMonths: 12,
  renewalReminderDays: 30,
  dailyPromotionPrice: 200,
  requireAdminReview: true,
  acceptWebJoinRequests: true,
};

export const currencyOptions: SelectOption[] = [
  { value: "EGP", label: "جنيه مصري (ج.م - EGP)" },
  { value: "SAR", label: "ريال سعودي (ر.س - SAR)" },
  { value: "AED", label: "درهم إماراتي (د.إ - AED)" },
];

export const languageOptions: SelectOption[] = [
  { value: "ar-rtl", label: "العربية — الاتجاه من اليمين لليسار (RTL)" },
  { value: "en-ltr", label: "English — Left to Right (LTR)" },
];
