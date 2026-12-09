interface SectionHeadingProps {
  title: string;
  hint?: string;
}

export const SectionHeading = ({ title, hint }: SectionHeadingProps) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h3 className="flex items-center gap-2 text-sm font-bold text-text-primary">
        <span className="h-4 w-1 rounded-full bg-text-primary" />
        {title}
      </h3>
      {hint && <p className="text-xs text-text-secondary">{hint}</p>}
    </div>
  );
};
