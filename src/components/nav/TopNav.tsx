"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import RoleSwitcher from "./RoleSwitcher";

const breadcrumbs: Record<string, string> = {
  "/student": "BUSI3020 / Marketing Strategy Essay",
  "/student/arc": "BUSI3020 / ARC Check",
  "/student/checklist": "BUSI3020 / Assessment Checklist",
  "/student/audit": "BUSI3020 / Draft Audit",
  "/staff": "BUSI3020 / Staff Dashboard",
};

interface TopNavProps {
  role: "student" | "staff";
}

export default function TopNav({ role }: TopNavProps) {
  const pathname = usePathname();
  const breadcrumb = breadcrumbs[pathname] ?? "BUSI3020";

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
        <div className="flex items-center gap-4 min-w-0">
          <Link href={role === "staff" ? "/staff" : "/student"} className="flex items-center gap-2 shrink-0">
            <div className="w-7 h-7 rounded-lg bg-coach-blue flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            </div>
            <span className="text-sm font-bold text-gray-900 hidden sm:block">Feedback Coach</span>
          </Link>

          <div className="hidden sm:flex items-center gap-2 text-sm text-text-secondary min-w-0">
            <span className="text-gray-300">/</span>
            <span className="truncate text-gray-600 font-medium">{breadcrumb}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {role === "student" && (
            <nav className="hidden md:flex items-center gap-1">
              <NavLink href="/student" label="Dashboard" pathname={pathname} />
              <NavLink href="/student/arc" label="ARC Check" pathname={pathname} />
              <NavLink href="/student/checklist" label="Checklist" pathname={pathname} />
              <NavLink href="/student/audit" label="Draft Audit" pathname={pathname} />
            </nav>
          )}
          <RoleSwitcher />
        </div>
      </div>
    </header>
  );
}

function NavLink({ href, label, pathname }: { href: string; label: string; pathname: string }) {
  const active = pathname === href;
  return (
    <Link
      href={href}
      className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
        active ? "bg-coach-blue-light text-coach-blue" : "text-gray-600 hover:bg-gray-100"
      }`}
    >
      {label}
    </Link>
  );
}
