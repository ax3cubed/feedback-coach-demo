"use client";

import { useState } from "react";
import FileDropZone from "./FileDropZone";
import MarkRangeBar from "./MarkRangeBar";
import SubmissionTimeline from "./SubmissionTimeline";
import { AuditResult } from "@/lib/mock-data/audit";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

interface AuditPageClientProps {
  auditData: AuditResult;
}

export default function AuditPageClient({ auditData }: AuditPageClientProps) {
  const [analysisComplete, setAnalysisComplete] = useState(false);

  return (
    <div className="space-y-6">
      <Card>
        <div className="mb-4">
          <Badge color={analysisComplete ? "green" : "blue"} className="mb-2">
            {analysisComplete ? "Analysis Complete" : "Upload Draft"}
          </Badge>
          <h2 className="text-lg font-semibold text-gray-900">
            {analysisComplete ? "Draft Audit Results" : "Upload your draft for AI feedback"}
          </h2>
          {!analysisComplete && (
            <p className="text-sm text-text-secondary mt-1">
              Your draft will be audited against the assessment brief and your completed checklist. You will receive a predicted mark range and improvement advice.
            </p>
          )}
        </div>

        {!analysisComplete ? (
          <FileDropZone onUploadComplete={() => setAnalysisComplete(true)} />
        ) : (
          <div className="space-y-6 fade-in">
            <div className="flex items-center gap-2 py-2 px-3 bg-coach-green-light rounded-lg">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2f9e44" strokeWidth="2.5">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm text-coach-green font-medium">Draft analysed successfully</span>
            </div>

            <MarkRangeBar
              low={auditData.markRange.low}
              high={auditData.markRange.high}
              label={auditData.markRange.label}
            />

            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-coach-blue text-white text-xs flex items-center justify-center">{auditData.improvements.length}</span>
                Improvement Opportunities
              </h3>
              <div className="space-y-2">
                {auditData.improvements.map((tip, i) => (
                  <div key={i} className="flex gap-3 p-3 bg-gray-50 rounded-lg">
                    <span className="text-coach-blue font-bold text-sm shrink-0 w-5 text-center">{i + 1}</span>
                    <p className="text-sm text-gray-700 leading-relaxed">{tip}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button variant="primary" onClick={() => setAnalysisComplete(false)} className="flex-1">
                Upload revised draft
              </Button>
              <Button variant="outline" href="/student">
                Back to Dashboard
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Submission timeline */}
      <Card>
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Readiness Timeline</h3>
        <SubmissionTimeline steps={auditData.timeline} />
      </Card>
    </div>
  );
}
