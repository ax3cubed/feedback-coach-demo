export interface ChecklistItem {
  id: number;
  label: string;
  required: boolean;
  defaultChecked: boolean;
  hint?: string;
}

export const submissionRequirements: ChecklistItem[] = [
  {
    id: 1,
    label: "Word count within 10% of limit (2,250–2,750 words)",
    required: true,
    defaultChecked: true,
    hint: "Word count excludes reference list and any appendices.",
  },
  {
    id: 2,
    label: "Correct referencing style (APA 7th edition)",
    required: true,
    defaultChecked: false,
    hint: "In-text citations and reference list must both follow APA 7th. Use the library's Cite Them Right resource.",
  },
  {
    id: 3,
    label: "Minimum 8 peer-reviewed academic sources",
    required: true,
    defaultChecked: false,
    hint: "Sources must be published within the last 10 years unless seminal works.",
  },
  {
    id: 4,
    label: "Essay uses correct font (Times New Roman 12pt or Arial 11pt)",
    required: true,
    defaultChecked: true,
  },
  {
    id: 5,
    label: "Line spacing set to 1.5 or double",
    required: true,
    defaultChecked: true,
  },
  {
    id: 6,
    label: "Student ID on every page header (not student name)",
    required: true,
    defaultChecked: false,
    hint: "This is an anonymous marking submission — do not include your name.",
  },
  {
    id: 7,
    label: "At least two relevant marketing frameworks applied",
    required: true,
    defaultChecked: false,
    hint: "Frameworks must be applied analytically, not just described.",
  },
  {
    id: 8,
    label: "Conclusion directly addresses the essay question",
    required: false,
    defaultChecked: false,
    hint: "A strong conclusion synthesises your argument rather than simply summarising.",
  },
];

export const selfAssessmentItems: ChecklistItem[] = [
  {
    id: 9,
    label: "My essay makes a clear and sustained argument throughout",
    required: false,
    defaultChecked: false,
  },
  {
    id: 10,
    label: "I have critically evaluated sources rather than just described them",
    required: false,
    defaultChecked: false,
    hint: "Critical evaluation means discussing limitations, comparing viewpoints, and forming a position.",
  },
  {
    id: 11,
    label: "Every paragraph links back to the central argument",
    required: false,
    defaultChecked: false,
  },
  {
    id: 12,
    label: "I have proofread for grammar, spelling, and clarity",
    required: false,
    defaultChecked: false,
  },
  {
    id: 13,
    label: "I am satisfied this represents my best work before submission",
    required: false,
    defaultChecked: false,
  },
];
