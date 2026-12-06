import { getRingGeometry } from "../utils/general-settings-view";

interface ComplianceRingProps {
  value: number;
}

export const ComplianceRing = ({ value }: ComplianceRingProps) => {
  const radius = 30;
  const { dashArray } = getRingGeometry(value, radius);

  return (
    <div className="relative size-20 shrink-0">
      <svg viewBox="0 0 76 76" className="size-20 -rotate-90">
        <circle
          cx="38"
          cy="38"
          r={radius}
          fill="none"
          strokeWidth="7"
          className="stroke-muted"
        />
        <circle
          cx="38"
          cy="38"
          r={radius}
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={dashArray}
          className="stroke-emerald-500"
        />
      </svg>

      <span className="absolute inset-0 flex items-center justify-center text-base font-bold text-primary">
        {value}%
      </span>
    </div>
  );
};
