import { RedFlag } from "@/lib/mock-data/staff";

interface RedFlagCardProps {
  flag: RedFlag;
}

const severityConfig = {
  high: {
    border: "border-l-coach-red",
    badge: "bg-coach-red-light text-coach-red",
    icon: "text-coach-red",
  },
  medium: {
    border: "border-l-coach-amber",
    badge: "bg-coach-amber-light text-coach-amber",
    icon: "text-coach-amber",
  },
  low: {
    border: "border-l-gray-300",
    badge: "bg-gray-100 text-gray-600",
    icon: "text-gray-500",
  },
};

export default function RedFlagCard({ flag }: RedFlagCardProps) {
  const config = severityConfig[flag.severity];

  return (
    <div className={`bg-surface-elevated border border-border border-l-4 ${config.border} rounded-xl p-4 flex gap-4`}>
      <div className={`w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center shrink-0 text-sm font-bold text-gray-600`}>
        {flag.studentName.split(" ").map((n) => n[0]).join("")}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <div>
            <p className="text-sm font-semibold text-gray-900">{flag.studentName}</p>
            <p className="text-xs text-text-muted">{flag.studentId}</p>
          </div>
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full shrink-0 ${config.badge}`}>
            {flag.flagType}
          </span>
        </div>
        <p className="text-xs text-text-secondary mt-2 leading-relaxed">{flag.description}</p>
        <p className="text-xs text-text-muted mt-1">Last seen: {flag.lastSeen}</p>
      </div>
    </div>
  );
}
