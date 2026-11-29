export const TabCount = ({ count }: { count: number }) => {
  return (
    <span className="size-5 rounded-full bg-white font-inter text-[10px] text-primary flex items-center justify-center">
      {count}
    </span>
  );
};
