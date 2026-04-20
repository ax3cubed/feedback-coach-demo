import ChecklistSection from "@/components/student/ChecklistSection";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { submissionRequirements, selfAssessmentItems } from "@/lib/mock-data/checklist";

export default function ChecklistPage() {
  const totalRequired = submissionRequirements.filter((i) => i.required).length;

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge color="purple">Checklist</Badge>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Assessment Checklist</h1>
          <p className="text-sm text-text-secondary mt-1">
            Check off requirements as you complete them. Items marked <span className="text-coach-red font-medium">Required</span> must be satisfied before submission.
          </p>
        </div>
        <Button variant="outline" href="/student/audit" className="shrink-0 hidden sm:flex">
          Upload Draft →
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-surface-elevated border border-border rounded-xl p-3 text-center">
          <p className="text-xs text-text-secondary">Total items</p>
          <p className="text-xl font-bold text-gray-900 mt-0.5">{submissionRequirements.length + selfAssessmentItems.length}</p>
        </div>
        <div className="bg-surface-elevated border border-border rounded-xl p-3 text-center">
          <p className="text-xs text-text-secondary">Required</p>
          <p className="text-xl font-bold text-coach-red mt-0.5">{totalRequired}</p>
        </div>
        <div className="bg-surface-elevated border border-border rounded-xl p-3 text-center">
          <p className="text-xs text-text-secondary">Pre-checked</p>
          <p className="text-xl font-bold text-coach-green mt-0.5">
            {[...submissionRequirements, ...selfAssessmentItems].filter((i) => i.defaultChecked).length}
          </p>
        </div>
      </div>

      <ChecklistSection
        title="Submission Requirements"
        description="These criteria are directly assessed by the marking rubric."
        items={submissionRequirements}
      />

      <ChecklistSection
        title="Self-Assessment"
        description="Rate your own work honestly before submitting. These are not graded but help you identify gaps."
        items={selfAssessmentItems}
      />

      <div className="flex gap-3">
        <Button variant="primary" href="/student/audit" className="flex-1">
          Ready to upload your draft →
        </Button>
        <Button variant="ghost" href="/student">
          Back
        </Button>
      </div>
    </div>
  );
}
