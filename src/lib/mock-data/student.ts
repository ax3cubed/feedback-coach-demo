export interface AssignmentDetails {
  courseCode: string;
  courseName: string;
  assignmentName: string;
  dueDate: string;
  wordLimit: number;
  weighting: number;
  submissionFormat: string;
}

export interface ArcStatus {
  score: number;
  label: string;
  completedAt: string;
  lastActivity: string;
}

export const assignmentDetails: AssignmentDetails = {
  courseCode: "BUSI3020",
  courseName: "Strategic Management",
  assignmentName: "Marketing Strategy Essay",
  dueDate: "2026-05-02",
  wordLimit: 2500,
  weighting: 40,
  submissionFormat: "Word Document (.docx) or PDF",
};

export const arcStatus: ArcStatus = {
  score: 72,
  label: "Developing Readiness",
  completedAt: "2026-04-18T14:32:00",
  lastActivity: "2 days ago",
};
