import AuditPageClient from "@/components/student/AuditPageClient";
import Badge from "@/components/ui/Badge";
import { auditResult } from "@/lib/mock-data/audit";

export default function AuditPage() {
  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Badge color="green">Draft Audit</Badge>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Draft Audit & Feedback</h1>
        <p className="text-sm text-text-secondary mt-1">
          Upload your draft to receive AI-generated feedback, a predicted mark range, and personalised improvement advice.
        </p>
      </div>

      <AuditPageClient auditData={auditResult} />
    </div>
  );
}
