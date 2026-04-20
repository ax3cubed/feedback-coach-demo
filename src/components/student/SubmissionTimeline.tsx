import { TimelineStep } from "@/lib/mock-data/audit";

interface SubmissionTimelineProps {
  steps: TimelineStep[];
}

export default function SubmissionTimeline({ steps }: SubmissionTimelineProps) {
  return (
    <div className="space-y-0">
      {steps.map((step, idx) => (
        <div key={step.id} className="flex gap-4">
          {/* Node + line */}
          <div className="flex flex-col items-center">
            <div
              className={`w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 ${
                step.status === "complete"
                  ? "bg-coach-green border-coach-green"
                  : step.status === "active"
                  ? "bg-coach-blue border-coach-blue animate-pulse"
                  : "bg-white border-gray-300"
              }`}
            >
              {step.status === "complete" ? (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7L5.5 10.5L12 3.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : step.status === "active" ? (
                <div className="w-2.5 h-2.5 rounded-full bg-white" />
              ) : (
                <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
              )}
            </div>
            {idx < steps.length - 1 && (
              <div className={`w-0.5 h-10 mt-1 ${step.status === "complete" ? "bg-coach-green" : "bg-gray-200"}`} />
            )}
          </div>

          {/* Content */}
          <div className={`pb-8 ${idx === steps.length - 1 ? "pb-0" : ""}`}>
            <div className="flex items-center gap-2 flex-wrap">
              <p
                className={`text-sm font-semibold ${
                  step.status === "complete"
                    ? "text-coach-green"
                    : step.status === "active"
                    ? "text-coach-blue"
                    : "text-gray-400"
                }`}
              >
                {step.label}
              </p>
              {step.date && (
                <span className="text-xs text-text-muted bg-gray-100 px-2 py-0.5 rounded-full">{step.date}</span>
              )}
            </div>
            <p className="text-xs text-text-secondary mt-0.5">{step.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
