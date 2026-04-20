interface Band {
  label: string;
  min: number;
  max: number;
  color: string;
  bg: string;
}

const bands: Band[] = [
  { label: "Fail", min: 0, max: 49, color: "#c92a2a", bg: "#ffe3e3" },
  { label: "Pass", min: 50, max: 64, color: "#e67700", bg: "#fff3bf" },
  { label: "Credit", min: 65, max: 74, color: "#2f9e44", bg: "#d3f9d8" },
  { label: "Distinction", min: 75, max: 84, color: "#3b5bdb", bg: "#dbe4ff" },
  { label: "High Dist.", min: 85, max: 100, color: "#7048e8", bg: "#e5dbff" },
];

interface MarkRangeBarProps {
  low: number;
  high: number;
  label: string;
}

export default function MarkRangeBar({ low, high, label }: MarkRangeBarProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-gray-800">Predicted mark range</p>
        <span className="text-sm font-bold text-coach-blue">{low}% – {high}%</span>
      </div>

      {/* Grade band bar */}
      <div className="relative h-8 flex rounded-lg overflow-hidden border border-border">
        {bands.map((band) => {
          const width = band.max - band.min + 1;
          const isInRange = low <= band.max && high >= band.min;
          return (
            <div
              key={band.label}
              className="relative flex items-center justify-center text-xs font-semibold transition-all"
              style={{
                width: `${width}%`,
                backgroundColor: isInRange ? band.color : band.bg,
                color: isInRange ? "white" : band.color,
              }}
              title={`${band.label}: ${band.min}–${band.max}%`}
            >
              <span className="hidden sm:block">{band.label}</span>
            </div>
          );
        })}

        {/* Range bracket overlay */}
        <div
          className="absolute top-0 bottom-0 border-l-2 border-r-2 border-white/60 pointer-events-none"
          style={{
            left: `${low}%`,
            width: `${high - low}%`,
          }}
        />
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-sm bg-coach-blue" />
          <span className="text-xs text-text-secondary">Your predicted range</span>
        </div>
        <span className="text-xs font-medium text-coach-blue">{label}</span>
      </div>

      <p className="text-xs text-text-secondary bg-coach-amber-light border border-coach-amber/20 rounded-lg p-3">
        <strong className="text-coach-amber">Important caveat:</strong> This is an estimated range based on your current draft and checklist completion. Your actual mark depends on how thoroughly you apply the feedback below. There is no ceiling on what you can achieve.
      </p>
    </div>
  );
}
