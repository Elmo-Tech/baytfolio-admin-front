import { useState } from "react";

import { Editor } from "@tinymce/tinymce-react";

import { BtnV2 } from "@/shared/components/common";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";

import { notificationsCopy } from "../../constants/content-notifications-copy.constants";
import {
  TINYMCE_API_KEY,
  TINYMCE_UPLOADCARE_PUBLIC_KEY,
} from "../../constants/tinymce.constants";
import { useTinyMceAiTokenProvider } from "../../hooks/use-tinymce-ai-token-provider";

interface TemplateEditorDialogProps {
  open: boolean;
  initialContent: string;
  onOpenChange: (open: boolean) => void;
  onSave: (content: string) => void;
}

export const TemplateEditorDialog = ({
  open,
  initialContent,
  onOpenChange,
  onSave,
}: TemplateEditorDialogProps) => {
  const copy = notificationsCopy.templates;

  const handleSave = (content: string) => {
    onSave(content);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>{copy.editorTitle}</DialogTitle>

          <DialogDescription>{copy.editorDescription}</DialogDescription>
        </DialogHeader>

        {open ? (
          <TemplateEditorForm
            initialContent={initialContent}
            onCancel={() => onOpenChange(false)}
            onSave={handleSave}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
};

interface TemplateEditorFormProps {
  initialContent: string;
  onCancel: () => void;
  onSave: (content: string) => void;
}

const TemplateEditorForm = ({
  initialContent,
  onCancel,
  onSave,
}: TemplateEditorFormProps) => {
  const copy = notificationsCopy.templates;
  const tokenProvider = useTinyMceAiTokenProvider();
  const [draft, setDraft] = useState(initialContent);

  return (
    <>
      <Editor
        apiKey={TINYMCE_API_KEY}
        init={{
          plugins: [
            // Core editing features
            "anchor",
            "autolink",
            "charmap",
            "codesample",
            "emoticons",
            "link",
            "lists",
            "media",
            "searchreplace",
            "table",
            "visualblocks",
            "wordcount",
            // Premium features
            "checklist",
            "mediaembed",
            "casechange",
            "formatpainter",
            "pageembed",
            "a11ychecker",
            "tinymcespellchecker",
            "permanentpen",
            "powerpaste",
            "advtable",
            "advcode",
            "advtemplate",
            "tinymceai",
            "uploadcare",
            "mentions",
            "tinycomments",
            "tableofcontents",
            "footnotes",
            "mergetags",
            "autocorrect",
            "typography",
            "inlinecss",
            "markdown",
            "importword",
            "exportword",
            "exportpdf",
          ],
          toolbar:
            "undo redo | tinymceai-chat tinymceai-quickactions tinymceai-review | blocks fontfamily fontsize | bold italic underline strikethrough | link media table mergetags | addcomment showcomments | spellcheckdialog a11ycheck typography uploadcare | align lineheight | checklist numlist bullist indent outdent | emoticons charmap | removeformat",
          tinycomments_mode: "embedded",
          tinycomments_author: "Author name",
          mergetags_list: [
            { value: "First.Name", title: "First Name" },
            { value: "Email", title: "Email" },
          ],
          tinymceai_token_provider: tokenProvider,
          uploadcare_public_key: TINYMCE_UPLOADCARE_PUBLIC_KEY,
        }}
        initialValue={initialContent}
        onEditorChange={(content) => setDraft(content)}
      />

      <DialogFooter>
        <BtnV2 type="button" variant="white" onClick={onCancel}>
          {copy.editorCancel}
        </BtnV2>

        <BtnV2 type="button" onClick={() => onSave(draft)}>
          {copy.saveTemplate}
        </BtnV2>
      </DialogFooter>
    </>
  );
};
