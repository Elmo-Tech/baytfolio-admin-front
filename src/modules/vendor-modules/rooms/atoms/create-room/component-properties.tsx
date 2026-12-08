import { BtnV2 } from "@/shared/components/common";
import { Input } from "@/shared/components/ui";

import { Plus, Trash2 } from "lucide-react";

import { componentPropertyRows } from "../../data/room-media.data";

export const ComponentProperties = () => {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-text-primary">خصائص القطعة</h3>
          <p className="mt-0.5 text-[11px] text-text-secondary">
            أضف أي تفاصيل إضافية (المقاس، الخامة، الطراز، إلخ)
          </p>
        </div>
        <BtnV2 type="button" variant="white" size="sm">
          <Plus className="size-4" />
          إضافة خاصية
        </BtnV2>
      </div>

      {componentPropertyRows.map((row) => (
        <div className="grid grid-cols-[1fr_1.4fr_0.7fr_auto] items-center gap-2">
          <Input defaultValue={row.label} aria-label="اسم الخاصية" />
          <Input defaultValue={row.value} aria-label={`قيمة ${row.label}`} />
          <Input defaultValue={row.unit} aria-label={`وحدة ${row.label}`} />
          <button
            type="button"
            aria-label={`حذف خاصية ${row.label}`}
            className="flex size-9 items-center justify-center rounded-lg text-text-secondary hover:bg-background hover:text-destructive"
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
