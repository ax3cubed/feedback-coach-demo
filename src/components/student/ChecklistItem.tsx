"use client";

import { useState } from "react";
import Badge from "@/components/ui/Badge";

interface ChecklistItemProps {
  id: number;
  label: string;
  required: boolean;
  defaultChecked: boolean;
  hint?: string;
}

export default function ChecklistItem({ label, required, defaultChecked, hint }: ChecklistItemProps) {
  const [checked, setChecked] = useState(defaultChecked);
  const [showHint, setShowHint] = useState(false);

  return (
    <div className={`flex items-start gap-3 py-3 px-4 rounded-lg transition-colors ${checked ? "bg-coach-green-light/40" : "hover:bg-gray-50"}`}>
      <button
        onClick={() => setChecked(!checked)}
        className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-all cursor-pointer ${
          checked
            ? "bg-coach-green border-coach-green"
            : "border-gray-300 bg-white hover:border-coach-green"
        }`}
        aria-label={checked ? "Mark incomplete" : "Mark complete"}
      >
        {checked && (
          <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
            <path d="M1 4L4 7L10 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>
      <div className="flex-1 min-w-0">
        <div className="flex items-start gap-2 flex-wrap">
          <span className={`text-sm leading-relaxed transition-all ${checked ? "line-through text-text-muted" : "text-gray-800"}`}>
            {label}
          </span>
          {required && !checked && (
            <Badge color="red" className="shrink-0">Required</Badge>
          )}
          {checked && (
            <Badge color="green" className="shrink-0">Done</Badge>
          )}
        </div>
        {hint && (
          <div className="mt-1">
            <button
              onClick={() => setShowHint(!showHint)}
              className="text-xs text-coach-blue hover:underline cursor-pointer"
            >
              {showHint ? "Hide hint" : "Show hint"}
            </button>
            {showHint && (
              <p className="text-xs text-text-secondary mt-1 leading-relaxed">{hint}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
