export interface TimelineStep {
  id: number;
  label: string;
  description: string;
  status: "complete" | "active" | "upcoming";
  date?: string;
}

export interface AuditResult {
  markRange: { low: number; high: number; label: string };
  improvements: string[];
  timeline: TimelineStep[];
}

export const auditResult: AuditResult = {
  markRange: {
    low: 62,
    high: 78,
    label: "Credit to Distinction",
  },
  improvements: [
    "Strengthen the thesis statement in the introduction — it currently lacks a clear argumentative position and reads more as a description of what will follow.",
    "The competitor analysis section relies too heavily on descriptive claims; integrate quantitative data (market share figures, growth rates) to support your assertions.",
    "Porter's Five Forces framework is introduced but not applied to your specific case — link each force explicitly to the company's strategic context.",
    "The conclusion does not synthesise the argument; it only restates points from earlier sections. Revise to show how your evidence collectively supports your central claim.",
    "Three of your eight sources are over 12 years old, which may not reflect current market conditions — consider replacing with more recent peer-reviewed literature.",
    "Transitions between sections are abrupt. Add signposting sentences (e.g., 'Building on this analysis…') to improve the essay's flow and coherence.",
  ],
  timeline: [
    {
      id: 1,
      label: "Draft uploaded",
      description: "Your draft has been received and queued for analysis.",
      status: "complete",
      date: "Today",
    },
    {
      id: 2,
      label: "Feedback Coach review",
      description: "AI analysis complete. Review feedback and checklist gaps.",
      status: "active",
      date: "Today",
    },
    {
      id: 3,
      label: "Revise with feedback",
      description: "Apply improvements and re-check your completed checklist.",
      status: "upcoming",
      date: "By 30 Apr",
    },
    {
      id: 4,
      label: "Final submission",
      description: "Submit your polished essay via the LMS submission portal.",
      status: "upcoming",
      date: "2 May 2026",
    },
  ],
};
