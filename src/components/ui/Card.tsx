import { ReactNode } from "react";

type Variant = "default" | "elevated" | "bordered" | "flat";

const variantClasses: Record<Variant, string> = {
  default: "bg-surface-elevated border border-border rounded-xl",
  elevated: "bg-surface-elevated rounded-xl shadow-md",
  bordered: "bg-surface-elevated border-2 border-border rounded-xl",
  flat: "bg-surface rounded-xl",
};

interface CardProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  padding?: boolean;
}

export default function Card({ children, variant = "default", className = "", padding = true }: CardProps) {
  return (
    <div className={`${variantClasses[variant]} ${padding ? "p-6" : ""} ${className}`}>
      {children}
    </div>
  );
}
