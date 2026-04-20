type Color = "blue" | "purple" | "green" | "amber" | "red" | "gray";

const colorClasses: Record<Color, string> = {
  blue: "bg-coach-blue-light text-coach-blue",
  purple: "bg-coach-purple-light text-coach-purple",
  green: "bg-coach-green-light text-coach-green",
  amber: "bg-coach-amber-light text-coach-amber",
  red: "bg-coach-red-light text-coach-red",
  gray: "bg-gray-100 text-gray-600",
};

interface BadgeProps {
  children: React.ReactNode;
  color?: Color;
  className?: string;
}

export default function Badge({ children, color = "blue", className = "" }: BadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${colorClasses[color]} ${className}`}>
      {children}
    </span>
  );
}
