import type {
  ReviewReplyStatus,
  ReviewTargetType,
  SelectOption,
} from "../types/reviews.types";

const allOption: SelectOption = { value: "all", label: "الكل" };

export const reviewFilterOptions = {
  replyStatus: [
    allOption,
    { value: "replied", label: "تم الرد" },
    { value: "unreplied", label: "لم يتم الرد" },
  ],
  rating: [
    { value: "all", label: "كل التقييمات" },
    { value: "5", label: "5 نجوم" },
    { value: "4", label: "4 نجوم" },
    { value: "3", label: "3 نجوم" },
    { value: "2", label: "نجمتان" },
    { value: "1", label: "نجمة واحدة" },
  ],
  target: [
    allOption,
    { value: "showroom", label: "المعرض" },
    { value: "room", label: "غرفة" },
  ],
};

export const replyStatusPresentation: Record<
  ReviewReplyStatus,
  { label: string; className: string; dotClassName: string }
> = {
  replied: {
    label: "تم الرد",
    className: "bg-success/10 text-success",
    dotClassName: "bg-success",
  },
  unreplied: {
    label: "لم يتم الرد",
    className: "bg-muted text-text-secondary",
    dotClassName: "bg-text-secondary",
  },
};

export const targetPresentation: Record<
  ReviewTargetType,
  { label: string; className: string }
> = {
  room: { label: "غرفة", className: "bg-muted text-text-secondary" },
  showroom: { label: "المعرض", className: "bg-muted text-text-secondary" },
};
