"use client";

import { usePathname, useRouter } from "next/navigation";

export default function RoleSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const isStaff = pathname.startsWith("/staff");

  return (
    <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
      <button
        onClick={() => router.push("/student")}
        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all cursor-pointer ${
          !isStaff
            ? "bg-coach-blue text-white shadow-sm"
            : "text-gray-500 hover:text-gray-700"
        }`}
      >
        Student
      </button>
      <button
        onClick={() => router.push("/staff")}
        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all cursor-pointer ${
          isStaff
            ? "bg-coach-purple text-white shadow-sm"
            : "text-gray-500 hover:text-gray-700"
        }`}
      >
        Staff
      </button>
    </div>
  );
}
