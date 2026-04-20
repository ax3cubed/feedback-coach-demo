export interface RedFlag {
  id: number;
  studentName: string;
  studentId: string;
  flagType: string;
  description: string;
  severity: "high" | "medium" | "low";
  lastSeen: string;
}

export interface StudentRow {
  id: string;
  name: string;
  arcScore: number | null;
  draftSubmitted: boolean;
  checklistCompletion: number;
  lastActivity: string;
  status: "On Track" | "At Risk" | "Overdue" | "Not Started";
}

export interface WeeklyData {
  week: string;
  arcCompletions: number;
  draftsUploaded: number;
  avgScore: number;
}

export const courseInfo = {
  code: "BUSI3020",
  name: "Marketing Strategy Essay",
  enrolled: 47,
  dueDate: "2 May 2026",
};

export const engagementStats = {
  arcCompletionRate: 68,
  avgArcScore: 71,
  draftsUploaded: 31,
  totalEnrolled: 47,
};

export const weeklyEngagement: WeeklyData[] = [
  { week: "Week 1", arcCompletions: 12, draftsUploaded: 0, avgScore: 65 },
  { week: "Week 2", arcCompletions: 18, draftsUploaded: 4, avgScore: 68 },
  { week: "Week 3", arcCompletions: 28, draftsUploaded: 14, avgScore: 70 },
  { week: "Week 4", arcCompletions: 32, draftsUploaded: 31, avgScore: 71 },
];

export const redFlags: RedFlag[] = [
  {
    id: 1,
    studentName: "Liam O'Connor",
    studentId: "s3798201",
    flagType: "No activity",
    description: "No login or tool activity detected for 8 days. Draft has not been submitted. Deadline is in 12 days.",
    severity: "high",
    lastSeen: "12 days ago",
  },
  {
    id: 2,
    studentName: "Mei Zhang",
    studentId: "s3841092",
    flagType: "Repeated low ARC scores",
    description: "Student has completed the ARC quiz 3 times with scores of 31%, 38%, and 40%. Comprehension of brief requirements remains low.",
    severity: "high",
    lastSeen: "Yesterday",
  },
  {
    id: 3,
    studentName: "Kofi Asante",
    studentId: "s3762348",
    flagType: "Draft not submitted",
    description: "Checklist is 85% complete but no draft has been uploaded with 12 days remaining. Student may need a deadline reminder.",
    severity: "medium",
    lastSeen: "3 days ago",
  },
];

export const students: StudentRow[] = [
  { id: "s3812045", name: "Priya Mehta", arcScore: 84, draftSubmitted: true, checklistCompletion: 87, lastActivity: "Today", status: "On Track" },
  { id: "s3798201", name: "Liam O'Connor", arcScore: 41, draftSubmitted: false, checklistCompletion: 20, lastActivity: "12 days ago", status: "Overdue" },
  { id: "s3841092", name: "Mei Zhang", arcScore: 40, draftSubmitted: false, checklistCompletion: 35, lastActivity: "Yesterday", status: "At Risk" },
  { id: "s3762348", name: "Kofi Asante", arcScore: 79, draftSubmitted: false, checklistCompletion: 85, lastActivity: "3 days ago", status: "At Risk" },
  { id: "s3820019", name: "Isabella Torres", arcScore: 91, draftSubmitted: true, checklistCompletion: 100, lastActivity: "Today", status: "On Track" },
  { id: "s3799305", name: "James Whitfield", arcScore: 66, draftSubmitted: true, checklistCompletion: 62, lastActivity: "2 days ago", status: "On Track" },
  { id: "s3834721", name: "Anika Patel", arcScore: 73, draftSubmitted: true, checklistCompletion: 75, lastActivity: "Today", status: "On Track" },
  { id: "s3778843", name: "Declan Murphy", arcScore: null, draftSubmitted: false, checklistCompletion: 0, lastActivity: "Never", status: "Not Started" },
  { id: "s3856102", name: "Sofia Eriksson", arcScore: 88, draftSubmitted: true, checklistCompletion: 92, lastActivity: "Today", status: "On Track" },
  { id: "s3742190", name: "Ravi Shankar", arcScore: 55, draftSubmitted: false, checklistCompletion: 45, lastActivity: "5 days ago", status: "At Risk" },
  { id: "s3863047", name: "Amara Osei", arcScore: 76, draftSubmitted: true, checklistCompletion: 80, lastActivity: "Yesterday", status: "On Track" },
  { id: "s3791234", name: "Tom Harrington", arcScore: null, draftSubmitted: false, checklistCompletion: 0, lastActivity: "Never", status: "Not Started" },
];
