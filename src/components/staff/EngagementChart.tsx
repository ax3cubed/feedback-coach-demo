"use client";

import { WeeklyData } from "@/lib/mock-data/staff";

interface EngagementChartProps {
  data: WeeklyData[];
}

export default function EngagementChart({ data }: EngagementChartProps) {
  const maxValue = Math.max(...data.map((d) => Math.max(d.arcCompletions, d.draftsUploaded)));
  const chartHeight = 140;

  function barHeight(value: number): number {
    return (value / maxValue) * chartHeight;
  }

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-gray-900">Weekly Engagement</h3>

      <div className="flex items-end gap-1.5 h-40 justify-between px-2">
        {data.map((week) => (
          <div key={week.week} className="flex flex-col items-center gap-1 flex-1">
            <div className="flex items-end gap-1 h-36">
              {/* ARC completions bar */}
              <div className="flex flex-col items-center gap-1 flex-1">
                <span className="text-xs text-coach-blue font-semibold">{week.arcCompletions}</span>
                <div
                  className="w-full bg-coach-blue rounded-t-sm min-h-[4px] transition-all"
                  style={{ height: barHeight(week.arcCompletions) }}
                  title={`ARC completions: ${week.arcCompletions}`}
                />
              </div>
              {/* Drafts uploaded bar */}
              <div className="flex flex-col items-center gap-1 flex-1">
                <span className="text-xs text-coach-green font-semibold">{week.draftsUploaded}</span>
                <div
                  className="w-full bg-coach-green rounded-t-sm min-h-[4px] transition-all"
                  style={{ height: barHeight(week.draftsUploaded) }}
                  title={`Drafts uploaded: ${week.draftsUploaded}`}
                />
              </div>
            </div>
            <span className="text-xs text-text-muted text-center">{week.week}</span>
          </div>
        ))}
      </div>

      {/* Avg score line note */}
      <div className="flex items-center gap-4 border-t border-border pt-3">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-sm bg-coach-blue" />
          <span className="text-xs text-text-secondary">ARC completions</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-sm bg-coach-green" />
          <span className="text-xs text-text-secondary">Drafts uploaded</span>
        </div>
        <div className="ml-auto text-xs text-text-muted">
          Avg ARC score this week: <strong className="text-gray-700">{data[data.length - 1].avgScore}%</strong>
        </div>
      </div>
    </div>
  );
}
