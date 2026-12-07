import { MessageCircle, Phone } from "lucide-react";

import type { Control } from "react-hook-form";

import { SectionCard } from "../../atoms/section-card";
import { TextField } from "../../atoms/showroom-identity/text-field";

import type { ShowroomIdentityValues } from "../../types/showroom-profile.types";

interface ContactCardProps {
  control: Control<ShowroomIdentityValues>;
}

export const ContactCard = ({ control }: ContactCardProps) => {
  return (
    <SectionCard
      icon={Phone}
      title="بيانات التواصل"
      description="قناة الاتصال الأساسية المتاحة للعملاء للتواصل والاستفسار المباشر."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <TextField
          control={control}
          name="phone"
          label="رقم الهاتف"
          type="tel"
          helper="يُستخدم للاتصالات المباشرة وتأكيد الحجوزات."
          startAddon={<Phone className="size-4 text-text-secondary" />}
        />

        <TextField
          control={control}
          name="whatsapp"
          label="رقم الواتساب"
          type="tel"
          helper="قناة المحادثة السريعة لاستقبال استفسارات المشترين الفورية."
          startAddon={<MessageCircle className="size-4 text-text-secondary" />}
        />
      </div>
    </SectionCard>
  );
};
