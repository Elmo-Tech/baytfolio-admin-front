import { BadgeCheck, FileText, IdCard, type LucideIcon } from "lucide-react";

import type { ShowroomTabKey } from "../types/showroom-profile.types";

interface ShowroomTab {
  value: ShowroomTabKey;
  label: string;
  icon: LucideIcon;
}

export const showroomTabs: ShowroomTab[] = [
  { value: "identity", label: "الهوية والتواصل", icon: IdCard },
  { value: "contract", label: "العقد", icon: FileText },
  { value: "verification", label: "التوثيق", icon: BadgeCheck },
];

export const showroomIdentityFormId = "showroom-identity-form";
