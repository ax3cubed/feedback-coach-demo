interface StatCardProps {
  label: string;
  value: string | number;
  sublabel?: string;
  icon?: React.ReactNode;
  color?: "blue" | "purple" | "green" | "amber" | "red";
}

const colorMap = {
  blue: "text-coach-blue bg-coach-blue-light",
  purple: "text-coach-purple bg-coach-purple-light",
  green: "text-coach-green bg-coach-green-light",
  amber: "text-coach-amber bg-coach-amber-light",
  red: "text-coach-red bg-coach-red-light",
};

export default function StatCard({ label, value, sublabel, icon, color = "blue" }: StatCardProps) {
  return (
    <div className="bg-surface-elevated border border-border rounded-xl p-5 flex items-start gap-4">
      {icon && (
        <div className={`p-2.5 rounded-lg ${colorMap[color]}`}>
          {icon}
        </div>
      )}
      <div className="min-w-0">
        <p className="text-sm text-text-secondary font-medium">{label}</p>
        <p className="text-2xl font-bold text-gray-900 mt-0.5">{value}</p>
        {sublabel && <p className="text-xs text-text-muted mt-0.5">{sublabel}</p>}
      </div>
    </div>
  );
}
