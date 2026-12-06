import { useState } from "react";

import { useWatch } from "react-hook-form";

import { SettingsSelectField } from "../../atoms/settings-select-field";
import { TemplateEditorDialog } from "./template-editor-dialog";
import { BtnV2 } from "@/shared/components/common";

import { Info } from "lucide-react";

import type { Control } from "react-hook-form";

import { notificationsCopy } from "../../constants/content-notifications-copy.constants";
import {
  templateOptions,
  templatePreview,
} from "../../data/notifications-settings.data";

import type { NotificationsSettingsValues } from "../../types/general-settings.types";

interface NotificationTemplateCardProps {
  control: Control<NotificationsSettingsValues>;
}

export const NotificationTemplateCard = ({
  control,
}: NotificationTemplateCardProps) => {
  const copy = notificationsCopy.templates;
  const selectedTemplate = useWatch({ control, name: "selectedTemplate" });
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [savedBodies, setSavedBodies] = useState<Record<string, string>>({});

  const templateBody =
    savedBodies[selectedTemplate] ?? `<p>${templatePreview.body}</p>`;

  const handleSaveTemplate = (content: string) => {
    setSavedBodies((bodies) => ({
      ...bodies,
      [selectedTemplate]: content,
    }));
  };

  return (
    <section className="rounded-xl border border-border bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-primary">{copy.title}</h2>

          <p className="mt-0.5 text-xs text-text-secondary">{copy.subtitle}</p>
        </div>

        <BtnV2
          type="button"
          variant="white"
          size="sm"
          onClick={() => setIsEditorOpen(true)}
        >
          {copy.openEditor}
        </BtnV2>
      </div>

      <div className="mt-4">
        <SettingsSelectField
          control={control}
          name="selectedTemplate"
          label={copy.selectLabel}
          options={templateOptions}
        />
      </div>

      <div className="mt-4 rounded-lg border border-border bg-light-sand/20 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-2 text-xs font-semibold text-primary">
            <span className="size-2 rounded-full bg-emerald-500" />

            {templatePreview.previewTitle}
          </p>

          <span className="text-[11px] text-text-secondary">
            {templatePreview.previewTech}
          </span>
        </div>

        <div className="mt-3 rounded-lg border border-border bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
            <span className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded bg-primary text-sm font-bold text-primary-foreground">
                {templatePreview.logoLetter}
              </span>

              <span className="text-sm font-bold text-primary">
                {templatePreview.brand}
              </span>
            </span>

            <span className="text-xs text-text-secondary">
              {templatePreview.from}
            </span>
          </div>

          <div
            className="mt-3 text-[13px] leading-6 text-text-secondary [&_p]:mb-2 [&_p:last-child]:mb-0"
            dangerouslySetInnerHTML={{ __html: templateBody }}
          />

          <BtnV2 type="button" size="sm" className="mt-4">
            {templatePreview.cta}
          </BtnV2>
        </div>

        <p className="mt-3 flex items-start gap-2 rounded-lg bg-badge-info-bg/60 p-3 text-[11px] leading-5 text-text-secondary">
          <Info className="mt-0.5 size-4 shrink-0 text-badge-info-fg" />
          {templatePreview.smsRules}
        </p>
      </div>

      <div className="mt-4">
        <p className="flex items-center gap-2 text-xs text-text-secondary">
          {templatePreview.variablesLabel}

          <span className="font-semibold text-primary">
            {templatePreview.variables.join("، ")}
          </span>
        </p>
      </div>

      <TemplateEditorDialog
        open={isEditorOpen}
        initialContent={templateBody}
        onOpenChange={setIsEditorOpen}
        onSave={handleSaveTemplate}
      />
    </section>
  );
};
