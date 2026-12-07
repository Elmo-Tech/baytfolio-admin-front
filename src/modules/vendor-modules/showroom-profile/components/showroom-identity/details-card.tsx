import { SectionCard } from "../../atoms/section-card";
import { SelectField } from "../../atoms/showroom-identity/select-field";
import { TextareaField } from "../../atoms/showroom-identity/textarea-field";
import { TextField } from "../../atoms/showroom-identity/text-field";

import { Store } from "lucide-react";

import type { Control } from "react-hook-form";

import {
  aboutMaxLength,
  activityTypeOptions,
} from "../../data/showroom-identity.data";

import type { ShowroomIdentityValues } from "../../types/showroom-profile.types";

interface DetailsCardProps {
  control: Control<ShowroomIdentityValues>;
}

export const DetailsCard = ({ control }: DetailsCardProps) => {
  return (
    <SectionCard
      icon={Store}
      title="بيانات المعرض"
      description="المعلومات التعريفية بالمعرض ونوع تخصصه التجاري."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <TextField control={control} name="showroomName" label="اسم المعرض" />

        <SelectField
          control={control}
          name="activityType"
          label="نوع النشاط"
          options={activityTypeOptions}
        />
      </div>

      <TextareaField
        control={control}
        name="about"
        label="نبذة عن المعرض"
        helper="اكتب نبذة مختصرة وواضحة تعرّف العملاء بالمعرض وما يقدمه."
        maxLength={aboutMaxLength}
        counterLabel={(length) => `${length} / ${aboutMaxLength} حرف`}
      />
    </SectionCard>
  );
};
