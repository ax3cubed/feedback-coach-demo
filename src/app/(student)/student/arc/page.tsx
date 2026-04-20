import ArcChatInterface from "@/components/student/ArcChatInterface";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { arcQuestions } from "@/lib/mock-data/arc";

export default function ArcPage() {
  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Badge color="blue">ARC Check</Badge>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Assessment Readiness Check</h1>
        <p className="text-sm text-text-secondary mt-1">
          Answer a few questions about the assignment brief. There are no wrong answers — this helps you identify gaps before you start writing.
        </p>
      </div>

      <Card variant="flat" className="flex gap-4 items-start py-4">
        <div className="p-2 rounded-lg bg-coach-blue-light text-coach-blue shrink-0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>
        <p className="text-sm text-gray-600">
          <strong className="text-gray-800">BUSI3020 — Marketing Strategy Essay.</strong> This quiz has {arcQuestions.length} questions. You can skip any question. Your responses are not graded and are used only to generate your readiness score.
        </p>
      </Card>

      <ArcChatInterface questions={arcQuestions} />
    </div>
  );
}
