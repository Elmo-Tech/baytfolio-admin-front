import type { ReactNode } from "react";

import { Switch } from "@/shared/components/ui";

import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import type { LucideIcon } from "lucide-react";

interface SettingsToggleFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  title: string;
  description: string;
  icon?: LucideIcon;
  footnote?: ReactNode;
  className?: string;
}

export const SettingsToggleField = <TFieldValues extends FieldValues>({
  control,
  name,
  title,
  description,
  icon: Icon,
  footnote,
  className = "rounded-lg border border-border bg-white p-4",
}: SettingsToggleFieldProps<TFieldValues>) => {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <div className={className}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              {Icon && (
                <span className="rounded-full bg-light-sand/50 p-2 text-primary">
                  <Icon className="size-5" />
                </span>
              )}

              <div>
                <p className="text-sm font-bold text-primary">{title}</p>
                <p className="mt-1 text-xs leading-5 text-text-secondary">
                  {description}
                </p>
              </div>
            </div>

            <Switch
              checked={field.value}
              onCheckedChange={field.onChange}
              aria-label={title}
              className="shrink-0"
            />
          </div>

          {footnote}
        </div>
      )}
    />
  );
};
