export interface ArcQuestion {
  id: number;
  question: string;
  hint: string;
}

export const arcQuestions: ArcQuestion[] = [
  {
    id: 1,
    question: "What do you understand to be the main argument you need to make in this essay?",
    hint: "Consider your thesis statement and the central claim your essay needs to defend.",
  },
  {
    id: 2,
    question: "Which marketing frameworks or models are most relevant to this analysis?",
    hint: "Think about SWOT, Porter's Five Forces, PESTLE, the Marketing Mix, or Ansoff Matrix.",
  },
  {
    id: 3,
    question: "How will you structure your argument across the 2,500-word limit?",
    hint: "Consider how much space to allocate to introduction, body sections, and conclusion.",
  },
  {
    id: 4,
    question: "What academic evidence or case studies are you planning to reference?",
    hint: "The brief requires a minimum of 8 peer-reviewed sources in APA 7th edition format.",
  },
  {
    id: 5,
    question: "What do you think is your biggest risk area for this assignment?",
    hint: "Common pitfalls include descriptive rather than analytical writing, and weak conclusions.",
  },
];

export const scoreThresholds = {
  low: 50,
  high: 70,
};

export const scoreLabels: Record<string, string> = {
  high: "Strong Readiness",
  medium: "Developing Readiness",
  low: "Needs Preparation",
};
