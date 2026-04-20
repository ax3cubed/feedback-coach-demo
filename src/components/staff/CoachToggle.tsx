"use client";

import { useState } from "react";

interface CoachToggleProps {
  initialEnabled?: boolean;
  assignmentName: string;
}

export default function CoachToggle({ initialEnabled = true, assignmentName }: CoachToggleProps) {
  const [enabled, setEnabled] = useState(initialEnabled);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-4 bg-surface-elevated border border-border rounded-xl p-5">
        <div>
          <p className="text-sm font-semibold text-gray-900">Feedback Coach</p>
          <p className="text-xs text-text-secondary mt-0.5">{assignmentName}</p>
        </div>
        <div className="flex items-center gap-3">
          <span className={`text-sm font-medium ${enabled ? "text-coach-green" : "text-gray-400"}`}>
            {enabled ? "Active" : "Disabled"}
          </span>
          <button
            onClick={() => setEnabled(!enabled)}
            className={`relative w-12 h-6 rounded-full transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 ${
              enabled ? "bg-coach-green focus:ring-coach-green" : "bg-gray-300 focus:ring-gray-400"
            }`}
            aria-label="Toggle Feedback Coach"
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${
                enabled ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>

      {!enabled && (
        <div className="bg-coach-amber-light border border-coach-amber/30 rounded-xl p-4 flex gap-3">
          <svg className="shrink-0 mt-0.5" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e67700" strokeWidth="2">
            <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          <p className="text-xs text-coach-amber leading-relaxed">
            <strong>Feedback Coach is disabled.</strong> Students can no longer access the ARC quiz, checklist, or draft upload for this assignment. This action has been logged. Students currently mid-session will complete their current interaction before access is removed.
          </p>
        </div>
      )}

      <div className="bg-gray-50 border border-border rounded-xl p-4 flex gap-3">
        <svg className="shrink-0 mt-0.5" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2">
          <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        <p className="text-xs text-text-secondary leading-relaxed">
          <strong className="text-gray-700">Fail-safe policy:</strong> Feedback Coach automatically deactivates at the end of the module to prevent data rollover between academic years. You do not need to manually disable it at the end of term.
        </p>
      </div>
    </div>
  );
}
