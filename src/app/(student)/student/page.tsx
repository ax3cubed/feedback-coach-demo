import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import ArcScoreDisplay from "@/components/student/ArcScoreDisplay";
import { assignmentDetails, arcStatus } from "@/lib/mock-data/student";

export default function StudentDashboard() {
  const dueDate = new Date(assignmentDetails.dueDate);
  const today = new Date("2026-04-20");
  const daysLeft = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Dashboard</h1>
          <p className="text-sm text-text-secondary mt-0.5">Welcome back — your assignment is due in {daysLeft} days.</p>
        </div>
        <Badge color="green">
          <span className="w-1.5 h-1.5 rounded-full bg-coach-green inline-block" />
          Feedback Coach: Active
        </Badge>
      </div>

      {/* Assignment overview + ARC score */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Assignment card */}
        <Card className="lg:col-span-2">
          <div className="flex items-start justify-between mb-4">
            <Badge color="blue">{assignmentDetails.courseCode}</Badge>
            <span className="text-xs text-text-muted">{assignmentDetails.courseName}</span>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">{assignmentDetails.assignmentName}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div>
              <p className="text-xs text-text-secondary font-medium uppercase tracking-wide">Due Date</p>
              <p className="text-sm font-semibold text-gray-800 mt-0.5">
                {dueDate.toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" })}
              </p>
            </div>
            <div>
              <p className="text-xs text-text-secondary font-medium uppercase tracking-wide">Word Limit</p>
              <p className="text-sm font-semibold text-gray-800 mt-0.5">{assignmentDetails.wordLimit.toLocaleString()} words</p>
            </div>
            <div>
              <p className="text-xs text-text-secondary font-medium uppercase tracking-wide">Weighting</p>
              <p className="text-sm font-semibold text-gray-800 mt-0.5">{assignmentDetails.weighting}% of grade</p>
            </div>
            <div className="col-span-2 sm:col-span-3">
              <p className="text-xs text-text-secondary font-medium uppercase tracking-wide">Submission Format</p>
              <p className="text-sm font-semibold text-gray-800 mt-0.5">{assignmentDetails.submissionFormat}</p>
            </div>
          </div>
        </Card>

        {/* ARC score card */}
        <Card className="flex flex-col items-center justify-center gap-2">
          <p className="text-xs font-semibold text-text-secondary uppercase tracking-wide">Assessment Readiness Score</p>
          <ArcScoreDisplay
            score={arcStatus.score}
            label={arcStatus.label}
            completedAt={arcStatus.lastActivity}
          />
        </Card>
      </div>

      {/* CTA actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ActionCard
          href="/student/arc"
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 12h6M12 9v6" /><circle cx="12" cy="12" r="10" />
            </svg>
          }
          title="Start ARC Check"
          description="Answer 5 quick questions to check your understanding of the brief."
          buttonLabel="Start Now"
          buttonVariant="primary"
          iconBg="bg-coach-blue-light text-coach-blue"
        />
        <ActionCard
          href="/student/checklist"
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
            </svg>
          }
          title="Assessment Checklist"
          description="Review submission requirements and self-assess your progress."
          buttonLabel="View Checklist"
          buttonVariant="outline"
          iconBg="bg-coach-purple-light text-coach-purple"
        />
        <ActionCard
          href="/student/audit"
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><polyline points="14,2 14,8 20,8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10,9 9,9 8,9" />
            </svg>
          }
          title="Upload Draft for Audit"
          description="Get AI feedback on your draft with a predicted mark range."
          buttonLabel="Upload Draft"
          buttonVariant="outline"
          iconBg="bg-coach-green-light text-coach-green"
        />
      </div>

      {/* Quick stats row */}
      <div className="grid grid-cols-3 gap-4">
        <QuickStat label="Days Remaining" value={String(daysLeft)} color="text-coach-amber" />
        <QuickStat label="ARC Score" value={`${arcStatus.score}%`} color="text-coach-blue" />
        <QuickStat label="Last Activity" value={arcStatus.lastActivity} color="text-gray-600" />
      </div>
    </div>
  );
}

function ActionCard({
  href, icon, title, description, buttonLabel, buttonVariant, iconBg,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  buttonLabel: string;
  buttonVariant: "primary" | "outline";
  iconBg: string;
}) {
  return (
    <Card className="flex flex-col gap-4">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${iconBg}`}>
        {icon}
      </div>
      <div className="flex-1">
        <h3 className="font-semibold text-gray-900">{title}</h3>
        <p className="text-sm text-text-secondary mt-1">{description}</p>
      </div>
      <Button variant={buttonVariant} href={href} className="w-full">
        {buttonLabel}
      </Button>
    </Card>
  );
}

function QuickStat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="bg-surface-elevated border border-border rounded-xl p-4 text-center">
      <p className="text-xs text-text-secondary font-medium">{label}</p>
      <p className={`text-xl font-bold mt-1 ${color}`}>{value}</p>
    </div>
  );
}
