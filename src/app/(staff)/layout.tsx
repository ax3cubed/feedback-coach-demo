import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { RightChatSidebar } from "@/components/layout/RightChatSidebar";

export default function StaffLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar role="staff" />
      <SidebarInset>
        {/* Staff-specific sticky course context bar */}
        <div className="shrink-0 flex items-center justify-between border-b border-border bg-white px-6 py-3">
          <div className="flex items-center gap-3">
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-gray-900">BUSI3020 — Marketing Strategy Essay</span>
              <span className="text-[11px] text-text-muted">Staff overview · 47 students enrolled</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-text-muted bg-surface rounded-md px-2 py-1 border border-border">Due 2 May 2026</span>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto bg-surface px-6 py-6">
          {children}
        </div>
      </SidebarInset>
      <RightChatSidebar context="default" />
    </SidebarProvider>
  );
}
