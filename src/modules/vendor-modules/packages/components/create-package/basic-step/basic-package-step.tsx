import { SectionCard } from "../../../atoms/create-package/section-card";
import { TextField } from "../../../atoms/create-package/text-field";
import { TextareaField } from "../../../atoms/create-package/textarea-field";
import { PackageImagePanel } from "./package-image-panel";

import { SlidersHorizontal } from "lucide-react";

import type { UseFormReturn } from "react-hook-form";

import type { CreatePackageValues } from "../../../types/packages.types";

interface BasicPackageStepProps {
  form: UseFormReturn<CreatePackageValues>;
}

export const BasicPackageStep = ({ form }: BasicPackageStepProps) => {
  return (
    <SectionCard
      icon={SlidersHorizontal}
      title="المعلومات الأساسية للباقة"
      description="أضف اسم الباقة ووصفها وصورتها الرئيسية التي تعبر عن جودتها المعمارية."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          control={form.control}
          name="name"
          label="اسم الباقة"
          required
        />
        <TextField
          control={form.control}
          name="sku"
          label="كود المعرض الداخلي (SKU)"
          optional
          helper="كود اختياري لإدارة الباقة داخل معرضك."
        />
      </div>

      <TextareaField
        control={form.control}
        name="about"
        label="نبذة عن الباقة"
      />

      <PackageImagePanel />
    </SectionCard>
  );
};
