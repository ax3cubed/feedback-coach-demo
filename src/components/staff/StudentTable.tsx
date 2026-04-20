"use client";

import { useState } from "react";
import { StudentRow } from "@/lib/mock-data/staff";

interface StudentTableProps {
  students: StudentRow[];
}

type SortKey = keyof StudentRow;

const statusConfig = {
  "On Track": "bg-coach-green-light text-coach-green",
  "At Risk": "bg-coach-amber-light text-coach-amber",
  "Overdue": "bg-coach-red-light text-coach-red",
  "Not Started": "bg-gray-100 text-gray-500",
};

export default function StudentTable({ students }: StudentTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [search, setSearch] = useState("");

  function handleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  const filtered = students
    .filter(
      (s) =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.id.includes(search)
    )
    .sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (av === null) return 1;
      if (bv === null) return -1;
      const cmp = av < bv ? -1 : av > bv ? 1 : 0;
      return sortDir === "asc" ? cmp : -cmp;
    });

  function SortIcon({ col }: { col: SortKey }) {
    if (sortKey !== col) return <span className="text-gray-300">↕</span>;
    return <span className="text-coach-blue">{sortDir === "asc" ? "↑" : "↓"}</span>;
  }

  function Th({ label, col }: { label: string; col: SortKey }) {
    return (
      <th
        onClick={() => handleSort(col)}
        className="px-4 py-3 text-left text-xs font-semibold text-text-secondary uppercase tracking-wide cursor-pointer hover:text-gray-900 select-none whitespace-nowrap"
      >
        {label} <SortIcon col={col} />
      </th>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-sm font-semibold text-gray-900">Student Gradebook</h3>
        <input
          type="text"
          placeholder="Search by name or ID…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-3 py-1.5 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-coach-blue/30 focus:border-coach-blue w-52"
        />
      </div>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-border">
            <tr>
              <Th label="Student" col="name" />
              <Th label="ARC Score" col="arcScore" />
              <Th label="Draft" col="draftSubmitted" />
              <Th label="Checklist %" col="checklistCompletion" />
              <Th label="Last Active" col="lastActivity" />
              <Th label="Status" col="status" />
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {filtered.map((student) => (
              <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <div>
                    <p className="font-medium text-gray-900">{student.name}</p>
                    <p className="text-xs text-text-muted">{student.id}</p>
                  </div>
                </td>
                <td className="px-4 py-3">
                  {student.arcScore !== null ? (
                    <span
                      className={`inline-flex px-2 py-0.5 rounded-full text-xs font-semibold ${
                        student.arcScore >= 70
                          ? "bg-coach-green-light text-coach-green"
                          : student.arcScore >= 50
                          ? "bg-coach-amber-light text-coach-amber"
                          : "bg-coach-red-light text-coach-red"
                      }`}
                    >
                      {student.arcScore}%
                    </span>
                  ) : (
                    <span className="text-text-muted text-xs">Not taken</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  {student.draftSubmitted ? (
                    <span className="text-coach-green text-xs font-semibold">✓ Submitted</span>
                  ) : (
                    <span className="text-text-muted text-xs">None</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 max-w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          student.checklistCompletion >= 80
                            ? "bg-coach-green"
                            : student.checklistCompletion >= 50
                            ? "bg-coach-amber"
                            : "bg-coach-red"
                        }`}
                        style={{ width: `${student.checklistCompletion}%` }}
                      />
                    </div>
                    <span className="text-xs text-text-secondary">{student.checklistCompletion}%</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs text-text-secondary">{student.lastActivity}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-semibold ${statusConfig[student.status]}`}>
                    {student.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="px-4 py-8 text-center text-sm text-text-muted">No students match your search.</div>
        )}
      </div>
      <p className="text-xs text-text-muted text-right">{filtered.length} of {students.length} students shown</p>
    </div>
  );
}
