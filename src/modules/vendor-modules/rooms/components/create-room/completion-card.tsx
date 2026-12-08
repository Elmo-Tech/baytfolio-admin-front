import { Badge } from "@/shared/components/ui";

import { CheckCircle2 } from "lucide-react";

interface CompletionCardProps {
  summary: string;
  items: string[];
}

export const CompletionCard = ({ summary, items }: CompletionCardProps) => {
  return (
    <section className="rounded-xl border border-border-subtle bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-bold text-text-primary">
          اكتمال هذه الخطوة
        </h2>
        <Badge className="bg-background text-text-secondary">{summary}</Badge>
      </div>

      <ul className="mt-4 space-y-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-center justify-between rounded-lg bg-background px-3 py-2.5 text-xs"
          >
            <span className="flex items-center gap-2 font-medium text-text-primary">
              <CheckCircle2 className="size-4 text-success" />
              {item}
            </span>
            <span className="font-semibold text-success">مكتمل</span>
          </li>
        ))}
      </ul>
    </section>
  );
};
