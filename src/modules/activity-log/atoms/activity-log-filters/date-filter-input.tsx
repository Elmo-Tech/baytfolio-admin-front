import { Input } from "@/shared/components/ui";

interface DateFilterInputProps {
  defaultValue?: string;
  onChange?: (value: string) => void;
}

const getTodayValue = (): string => {
  return new Date().toISOString().slice(0, 10);
};

export const DateFilterInput = ({
  defaultValue,
  onChange,
}: DateFilterInputProps) => {
  return (
    <Input
      type="date"
      aria-label="تاريخ السجل"
      defaultValue={defaultValue ?? getTodayValue()}
      onChange={(event) => onChange?.(event.target.value)}
      className="h-11 shadow-none bg-background"
    />
  );
};
