import Badge from "@/components/ui/Badge";
import StatCard from "@/components/ui/StatCard";
import Card from "@/components/ui/Card";
import CoachToggle from "@/components/staff/CoachToggle";
import EngagementChart from "@/components/staff/EngagementChart";
import RedFlagCard from "@/components/staff/RedFlagCard";
import StudentTable from "@/components/staff/StudentTable";
import {
  courseInfo,
  engagementStats,
  weeklyEngagement,
  redFlags,
  students,
} from "@/lib/mock-data/staff";

export default function StaffDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge color="purple">{courseInfo.code}</Badge>
            <span className="text-xs text-text-secondary">{courseInfo.enrolled} students enrolled</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Staff Dashboard</h1>
          <p className="text-sm text-text-secondary mt-0.5">{courseInfo.name} — Due {courseInfo.dueDate}</p>
        </div>
      </div>

      {/* Toggle */}
      <CoachToggle assignmentName={`${courseInfo.code} — ${courseInfo.name}`} />

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="ARC Completion Rate"
          value={`${engagementStats.arcCompletionRate}%`}
          sublabel={`${Math.round(engagementStats.totalEnrolled * engagementStats.arcCompletionRate / 100)} of ${engagementStats.totalEnrolled} students`}
          color="blue"
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" />
            </svg>
          }
        />
        <StatCard
          label="Avg ARC Score"
          value={`${engagementStats.avgArcScore}%`}
          sublabel="Developing Readiness"
          color="purple"
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          }
        />
        <StatCard
          label="Drafts Uploaded"
          value={`${engagementStats.draftsUploaded}`}
          sublabel={`${engagementStats.totalEnrolled - engagementStats.draftsUploaded} students yet to submit`}
          color="green"
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><polyline points="14,2 14,8 20,8" />
            </svg>
          }
        />
      </div>

      {/* Chart + Red Flags */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <EngagementChart data={weeklyEngagement} />
        </Card>

        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-gray-900">Exception Report</h3>
            <Badge color="red">{redFlags.length} flagged</Badge>
          </div>
          <p className="text-xs text-text-secondary">Students who may need proactive support before the submission deadline.</p>
          <div className="space-y-2">
            {redFlags.map((flag) => (
              <RedFlagCard key={flag.id} flag={flag} />
            ))}
          </div>
        </div>
      </div>

      {/* Cohort insight */}
      <Card variant="flat" className="flex gap-3 py-4">
        <div className="p-2 rounded-lg bg-coach-amber-light text-coach-amber shrink-0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-800">Cohort Insight</p>
          <p className="text-xs text-text-secondary mt-0.5">
            Based on ARC responses, <strong className="text-gray-700">70% of students</strong> show uncertainty around methodology requirements. Consider a short tutorial session or an announcement clarifying expected analytical depth before the deadline.
          </p>
        </div>
      </Card>

      {/* Student table */}
      <Card>
        <StudentTable students={students} />
      </Card>
    </div>
  );
}
