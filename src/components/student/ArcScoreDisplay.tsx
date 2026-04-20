import ProgressRing from "@/components/ui/ProgressRing";

interface ArcScoreDisplayProps {
  score: number;
  label: string;
  completedAt?: string;
}

function getColor(score: number): string {
  if (score >= 70) return "#2f9e44";
  if (score >= 50) return "#e67700";
  return "#c92a2a";
}

function getLabelColor(score: number): string {
  if (score >= 70) return "text-coach-green";
  if (score >= 50) return "text-coach-amber";
  return "text-coach-red";
}

export default function ArcScoreDisplay({ score, label, completedAt }: ArcScoreDisplayProps) {
  const color = getColor(score);
  const labelColor = getLabelColor(score);

  return (
    <div className="flex flex-col items-center gap-3">
      <ProgressRing value={score} size={140} strokeWidth={12} color={color}>
        <div className="text-center">
          <span className="text-3xl font-bold text-gray-900">{score}</span>
          <span className="text-sm text-text-secondary block">/ 100</span>
        </div>
      </ProgressRing>
      <div className="text-center">
        <p className={`text-sm font-semibold ${labelColor}`}>{label}</p>
        {completedAt && (
          <p className="text-xs text-text-muted mt-0.5">Last attempt: {completedAt}</p>
        )}
      </div>
    </div>
  );
}
